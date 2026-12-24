import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;
const ADMIN_EMAIL = 'hertznel@gmail.com';
const ALLOWED_MIME = new Set(['image/jpeg', 'image/png', 'image/webp']);
const MAX_IMAGES = 6;
const MAX_IMAGE_B64 = 5_500_000; // ~4 MB decoded
const MAX_TOTAL_B64 = 16_000_000;
const B64_RE = /^[A-Za-z0-9+/=\s]+$/;

// Load public Firebase web config for server-side ID token verification
let firebaseApiKey = '';
try {
  const fbCfg = JSON.parse(fs.readFileSync(path.join(__dirname, 'firebase-applet-config.json'), 'utf8'));
  firebaseApiKey = String(fbCfg.apiKey || '');
} catch {
  firebaseApiKey = '';
}

let cachedKey = '';
let cachedAi = null;
function getAI() {
  const key = (process.env.GEMINI_API_KEY || '').trim();
  if (!key) return null;
  if (!cachedAi || cachedKey !== key) {
    cachedKey = key;
    cachedAi = new GoogleGenAI({
      apiKey: key,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } }
    });
  }
  return cachedAi;
}

// Lightweight per-user rate limiter (30 strip-batches per minute so long scrolling screenshots scan smoothly)
const rateBuckets = new Map();
function checkRateLimit(key) {
  const now = Date.now();
  const windowMs = 60_000;
  const maxReqs = 30;
  const recent = (rateBuckets.get(key) || []).filter((t) => now - t < windowMs);
  if (recent.length >= maxReqs) {
    rateBuckets.set(key, recent);
    return false;
  }
  recent.push(now);
  rateBuckets.set(key, recent);
  if (rateBuckets.size > 200) {
    for (const [k, times] of rateBuckets.entries()) {
      if (!times.some((t) => now - t < windowMs)) rateBuckets.delete(k);
    }
  }
  return true;
}

const reqRateBuckets = new Map();
function checkRequestRateLimit(key) {
  const now = Date.now();
  const windowMs = 10 * 60_000;
  const maxReqs = 5;
  const recent = (reqRateBuckets.get(key) || []).filter((t) => now - t < windowMs);
  if (recent.length >= maxReqs) {
    reqRateBuckets.set(key, recent);
    return false;
  }
  recent.push(now);
  reqRateBuckets.set(key, recent);
  if (reqRateBuckets.size > 500) {
    for (const [k, times] of reqRateBuckets.entries()) {
      if (!times.some((t) => now - t < windowMs)) reqRateBuckets.delete(k);
    }
  }
  return true;
}

async function verifyVerifiedToken(req, missingMsg = 'Please sign in to continue.') {
  const authHeader = String(req.headers.authorization || '');
  if (!authHeader.startsWith('Bearer ')) {
    return { ok: false, status: 401, error: missingMsg };
  }
  const idToken = authHeader.slice(7).trim();
  if (!idToken || idToken.length > 4096) {
    return { ok: false, status: 401, error: 'Invalid sign-in token. Please sign in again.' };
  }
  if (!firebaseApiKey) {
    return { ok: false, status: 500, error: 'Server authentication config is missing.' };
  }
  const res = await fetch(
    `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(firebaseApiKey)}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ idToken })
    }
  );
  if (!res.ok) {
    return { ok: false, status: 401, error: 'Your session expired. Please sign in again.' };
  }
  const data = await res.json();
  const user = data?.users?.[0];
  if (!user || !user.localId) {
    return { ok: false, status: 401, error: 'Could not verify your account. Please sign in again.' };
  }
  const email = String(user.email || '').toLowerCase();
  if (!user.emailVerified || !email) {
    return { ok: false, status: 403, error: 'Please verify your email address first.' };
  }
  return {
    ok: true,
    uid: user.localId,
    email,
    displayName: String(user.displayName || '').trim().slice(0, 100)
  };
}

async function verifyAdminToken(req) {
  const check = await verifyVerifiedToken(req, 'Please sign in as an admin to scan songs from photos.');
  if (!check.ok) return check;
  if (check.email !== ADMIN_EMAIL) {
    return { ok: false, status: 403, error: 'Only verified admins can add songs from photos.' };
  }
  return check;
}

function escapeHtml(val) {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function stripHeaderCtl(val, maxLen = 160) {
  return String(val ?? '')
    .replace(/[\r\n\u0000-\u001f\u007f]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

function cleanText(val, maxLen) {
  return String(val ?? '')
    .replace(/\u0000/g, '')
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .slice(0, maxLen);
}

const SCAN_SYSTEM_INSTRUCTION = `You are a precision chord-sheet transcriber for guitar and worship songbooks.
Given one or more screenshots or photos of a song chord sheet (including tall scrolling screenshots split into sequential strips), accurately extract:
1. "title": The exact song title (clean title case, no extra app UI labels). Only return it when visible in the image(s); on continuation parts where no title header appears, return "".
2. "artist": The artist or songwriter name if clearly shown. Otherwise return "".
3. "text": The chord-and-lyric sheet formatted for a monospace font (Courier Prime).

Formatting rules for "text":
- Ignore ALL app/phone/browser UI chrome: clocks, battery icons, back arrows, share buttons, sticky top/bottom bars, ads, "Key: ...", "Tuning: ...", "Capo: ...", "Chords", "TRANSPOSE", "AUTOFIT", "FONT", "EDIT", chord diagram drawings, audio bars, comments, watermarks, page numbers.
- Keep section labels on their own line, such as [Intro], [Verse], [Verse 1], [Pre-Chorus], [Chorus], [Bridge], [Instrumental], [Tag], [Outro]. Put one blank line between sections.
- For every sung line with chords, put the chord line DIRECTLY above the lyric line. Use plain ASCII spaces so each chord starts directly above the exact word or syllable where it appears in the image.
- Keep standard chord symbols exact, including accidentals, slash basses, and extensions (e.g., G, C, D, Em, Am, C#m, Bb, F#m7, D/F#, G/B, Cadd9, Gsus4). Separate adjacent chords on the same line with at least one space.
- If multiple images are sent together, merge them seamlessly in reading order and NEVER duplicate overlapping lines across the boundary between those images.
- If continuation context (previous transcribed lines) is provided, DO NOT repeat any overlapping lines from the end of that context—start cleanly with the first NEW line after it. Still keep legitimate repeated choruses that appear later in the screenshot.
- If a continuation image contains ONLY blank space, ads, comments, footer links, or chord diagrams with no lyrics/chords, return empty strings for title, artist, and text.
- Do not add commentary, markdown fences, or explanations.`;

const SCAN_SCHEMA = {
  type: 'object',
  properties: {
    title: { type: 'string', description: 'Exact song title, or empty string if missing.' },
    artist: { type: 'string', description: 'Artist or songwriter name, or empty string if missing.' },
    text: { type: 'string', description: 'Full monospace chord sheet with chord lines aligned directly above lyric lines.' }
  },
  required: ['title', 'artist', 'text']
};

app.post('/api/scan-song', express.json({ limit: '18mb' }), async (req, res) => {
  try {
    const authCheck = await verifyAdminToken(req);
    if (!authCheck.ok) {
      return res.status(authCheck.status).json({ error: authCheck.error });
    }

    const ai = getAI();
    if (!ai) {
      return res.status(503).json({ error: 'No Gemini API key is set yet. Open Settings > Secrets in AI Studio to add or select GEMINI_API_KEY, then try again.' });
    }

    if (!checkRateLimit(authCheck.uid)) {
      return res.status(429).json({ error: 'Too many scans in a minute. Please wait a moment and try again.' });
    }

    const rawImages = req.body?.images;
    if (!Array.isArray(rawImages) || rawImages.length < 1 || rawImages.length > MAX_IMAGES) {
      return res.status(400).json({ error: `Please upload between 1 and ${MAX_IMAGES} images.` });
    }

    const inputParts = [];
    let totalB64 = 0;
    for (const img of rawImages) {
      const mimeType = String(img?.mimeType || '').toLowerCase();
      const data = String(img?.data || '').replace(/\s+/g, '');
      if (!ALLOWED_MIME.has(mimeType)) {
        return res.status(400).json({ error: 'Only JPEG, PNG, and WebP images are supported.' });
      }
      if (!data || data.length > MAX_IMAGE_B64 || !B64_RE.test(data)) {
        return res.status(400).json({ error: 'One of the images is invalid or too large.' });
      }
      totalB64 += data.length;
      if (totalB64 > MAX_TOTAL_B64) {
        return res.status(400).json({ error: 'Total image size is too large. Try fewer photos.' });
      }
      inputParts.push({
        type: 'image',
        mime_type: mimeType,
        data
      });
    }

    const partIndex = Math.max(1, Math.min(20, parseInt(req.body?.partIndex, 10) || 1));
    const partCount = Math.max(1, Math.min(20, parseInt(req.body?.partCount, 10) || 1));
    const isContinuation = partCount > 1 && partIndex > 1;
    const previousTail = cleanText(req.body?.previousTail, 1500).trimEnd();
    const hasCleanCut = Boolean(req.body?.hasCleanCut);

    let promptText;
    if (partCount > 1) {
      promptText = `This is part ${partIndex} of ${partCount} from a long scrolling chord-sheet screenshot (${rawImages.length} strip${rawImages.length > 1 ? 's' : ''} in this batch, in top-to-bottom reading order).`;
      if (isContinuation) {
        promptText += hasCleanCut
          ? ' Continue transcribing from the very top of this batch. Leave "title" and "artist" as "" unless missing earlier.'
          : ' The top may slightly overlap the bottom of the previous part; skip any overlapping lines and continue cleanly. Leave "title" and "artist" as "".';
        if (previousTail) {
          promptText += `\n\nLast transcribed lines before this part (DO NOT repeat these overlapping lines):\n${previousTail}`;
        }
      } else {
        promptText += ' Extract the song title, artist (if shown), and all chord/lyric lines visible in this batch in monospace alignment.';
      }
      promptText += '\nReturn only the JSON object.';
    } else {
      promptText = rawImages.length > 1
        ? `Transcribe this song from the ${rawImages.length} images in order (they may be overlapping slices of one scrolling screenshot). Return the merged JSON object with title, artist, and monospace-aligned chord sheet text.`
        : 'Transcribe this song chord sheet image. Return the JSON object with title, artist, and monospace-aligned chord sheet text.';
    }

    inputParts.push({
      type: 'text',
      text: promptText
    });

    let interaction;
    let lastErr;
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        interaction = await ai.interactions.create({
          model: 'gemini-helium',
          system_instruction: SCAN_SYSTEM_INSTRUCTION,
          input: inputParts,
          generation_config: { thinking_level: 'low' },
          store: false,
          response_format: {
            type: 'text',
            mime_type: 'application/json',
            schema: SCAN_SCHEMA
          }
        });
        lastErr = null;
        break;
      } catch (err) {
        lastErr = err;
        const msg = String(err?.message || err);
        const transient = /\b(500|502|503|504|UNAVAILABLE|DEADLINE_EXCEEDED)\b/i.test(msg);
        if (!transient || attempt === 1) break;
        await new Promise((r) => setTimeout(r, 800 * (attempt + 1)));
      }
    }

    if (lastErr || !interaction) {
      const msg = String(lastErr?.message || lastErr || 'Unknown error');
      console.error('Scan error:', msg);
      if (/API_KEY_INVALID|PERMISSION_DENIED|\b403\b/i.test(msg)) {
        return res.status(502).json({ error: 'The Gemini API key is invalid or missing permissions. Check Settings > Secrets.' });
      }
      if (/RESOURCE_EXHAUSTED|\b429\b/i.test(msg)) {
        return res.status(429).json({ error: 'Scanning quota reached for now. Please try again in a minute.' });
      }
      return res.status(502).json({ error: 'Could not read the photo right now. Please try again.' });
    }

    const rawOut = (interaction.output_text || '').trim();
    if (!rawOut) {
      return res.status(502).json({ error: 'Could not detect any song text in that image. Try a clearer photo.' });
    }

    let parsed;
    try {
      parsed = JSON.parse(rawOut);
    } catch {
      const start = rawOut.indexOf('{');
      const end = rawOut.lastIndexOf('}');
      if (start >= 0 && end > start) {
        try {
          parsed = JSON.parse(rawOut.slice(start, end + 1));
        } catch {
          return res.status(502).json({ error: 'Could not format the song from that image. Please try again.' });
        }
      } else {
        return res.status(502).json({ error: 'Could not format the song from that image. Please try again.' });
      }
    }

    const result = {
      title: cleanText(parsed?.title, 160).trim(),
      artist: cleanText(parsed?.artist, 160).trim(),
      text: cleanText(parsed?.text, 50000).trimEnd()
    };

    if (!result.title && !result.text && !isContinuation) {
      return res.status(422).json({ error: 'No lyrics or chords were found in the image. Try a closer, clearer screenshot.' });
    }

    return res.json(result);
  } catch (err) {
    console.error('Scan route error:', err);
    return res.status(500).json({ error: 'Something went wrong while reading the photo.' });
  }
});

app.post('/api/request-song', express.json({ limit: '16kb' }), async (req, res) => {
  try {
    const authCheck = await verifyVerifiedToken(req, 'Please sign in to send a song request.');
    if (!authCheck.ok) {
      return res.status(authCheck.status).json({ error: authCheck.error });
    }
    if (!checkRequestRateLimit(authCheck.uid)) {
      return res.status(429).json({ error: 'You have sent several requests recently. Please wait a few minutes before sending another.' });
    }

    const title = cleanText(req.body?.title, 160).trim();
    const artist = cleanText(req.body?.artist, 160).trim();
    const note = cleanText(req.body?.note, 300).trim();
    if (!title) {
      return res.status(400).json({ error: 'Please enter a song name.' });
    }

    const resendKey = (process.env.RESEND_API_KEY || '').trim();
    if (!resendKey) {
      return res.json({ ok: true, emailed: false, mailConfigured: false });
    }

    const fromAddr = stripHeaderCtl(process.env.REQUEST_FROM_EMAIL || '', 200)
      || 'AChord Song Requests <onboarding@resend.dev>';
    const subjectParts = [stripHeaderCtl(title, 100)];
    if (artist) subjectParts.push(stripHeaderCtl(artist, 80));
    const subject = `AChord Song Request: ${subjectParts.join(' - ')}`.slice(0, 200);
    const fallbackReqName = authCheck.email.includes('@') ? authCheck.email.split('@')[0] : 'Player';
    const requesterName = stripHeaderCtl(authCheck.displayName || fallbackReqName, 100) || fallbackReqName;
    const requesterLabel = `${requesterName} (${authCheck.email})`;

    const textLines = [
      'A new song request was submitted on AChord:',
      '',
      `Song Name: ${title}`,
      `Artist: ${artist || '(Not specified)'}`
    ];
    if (note) textLines.push(`Note: ${note}`);
    textLines.push('', `Requested by: ${requesterLabel}`, '', 'You can also view and manage requests inside AChord under Logo menu > Song requests.');

    const htmlBody = [
      '<div style="font-family:system-ui,-apple-system,sans-serif;max-width:540px;color:#1F1A14;line-height:1.5">',
      '<h2 style="margin:0 0 12px;font-size:18px"><span style="color:#FD9E01">A</span>Chord Song Request</h2>',
      '<table style="width:100%;border-collapse:collapse;background:#FAF9F7;border:1px solid #E4DED5;border-radius:10px">',
      `<tr><td style="padding:10px 14px;font-weight:700;width:120px;border-bottom:1px solid #E4DED5">Song Name</td><td style="padding:10px 14px;border-bottom:1px solid #E4DED5">${escapeHtml(title)}</td></tr>`,
      `<tr><td style="padding:10px 14px;font-weight:700;border-bottom:1px solid #E4DED5">Artist</td><td style="padding:10px 14px;border-bottom:1px solid #E4DED5">${escapeHtml(artist || '(Not specified)')}</td></tr>`,
      note ? `<tr><td style="padding:10px 14px;font-weight:700;border-bottom:1px solid #E4DED5">Note</td><td style="padding:10px 14px;border-bottom:1px solid #E4DED5">${escapeHtml(note).replace(/\n/g, '<br>')}</td></tr>` : '',
      `<tr><td style="padding:10px 14px;font-weight:700;border-bottom:1px solid #E4DED5">Requested by</td><td style="padding:10px 14px;border-bottom:1px solid #E4DED5"><strong>${escapeHtml(requesterName)}</strong></td></tr>`,
      `<tr><td style="padding:10px 14px;font-weight:700">Email</td><td style="padding:10px 14px">${escapeHtml(authCheck.email)}</td></tr>`,
      '</table>',
      '<p style="margin:14px 0 0;font-size:13px;color:#6F6A63">Saved in AChord under Logo menu → Song requests.</p>',
      '</div>'
    ].join('');

    const mailRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${resendKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: fromAddr,
        to: [ADMIN_EMAIL],
        reply_to: authCheck.email,
        subject,
        text: textLines.join('\n'),
        html: htmlBody
      })
    });

    if (!mailRes.ok) {
      const errText = await mailRes.text().catch(() => '');
      console.error('Resend email error:', mailRes.status, errText.slice(0, 300));
      return res.status(502).json({
        ok: false,
        emailed: false,
        mailConfigured: true,
        error: 'Your request was saved, but the email notification could not be sent right now.'
      });
    }

    return res.json({ ok: true, emailed: true, mailConfigured: true });
  } catch (err) {
    console.error('Request song route error:', err);
    return res.status(500).json({ error: 'Could not send email notification right now.' });
  }
});

// Return JSON errors for oversized or malformed JSON request bodies on /api/*
app.use('/api', (err, _req, res, _next) => {
  if (err?.type === 'entity.too.large') {
    return res.status(413).json({ error: 'The photo upload is too large. Try cropping or uploading fewer screenshots.' });
  }
  if (err instanceof SyntaxError && 'body' in err) {
    return res.status(400).json({ error: 'Invalid upload request. Please try again.' });
  }
  console.error('API middleware error:', err);
  return res.status(500).json({ error: 'Something went wrong while reading the photo.' });
});

const publicFiles = new Set([
  '/index.html',
  '/manifest.json',
  '/sw.js',
  '/icon.png',
  '/firebase-applet-config.json',
  '/app-firebase.js',
  '/hymns-catalog.js'
]);

function sendNoCache(res, filePath) {
  if (/\.(html|js|json)$/i.test(filePath)) {
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
    res.setHeader('Pragma', 'no-cache');
  }
  return res.sendFile(filePath);
}

app.get('/', (_req, res) => {
  return sendNoCache(res, path.join(__dirname, 'index.html'));
});

app.use((req, res) => {
  if (publicFiles.has(req.path)) {
    return sendNoCache(res, path.join(__dirname, req.path.slice(1)));
  }
  return sendNoCache(res.status(404), path.join(__dirname, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`AChord running at http://0.0.0.0:${PORT}`);
});
