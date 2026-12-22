/**
 * Security Rules verification test suite for AeChord ("Dirty Dozen" payloads).
 * Run against the Firestore emulator with @firebase/rules-unit-testing if installed locally.
 */
export const DIRTY_DOZEN_CASES = [
  {
    id: 1,
    name: 'Guest creates a song',
    auth: null,
    op: 'create',
    path: 'songs/song-1',
    expect: 'PERMISSION_DENIED'
  },
  {
    id: 2,
    name: 'Non-admin verified user creates a song',
    auth: { uid: 'user-1', email: 'player@example.com', email_verified: true },
    op: 'create',
    path: 'songs/song-1',
    expect: 'PERMISSION_DENIED'
  },
  {
    id: 3,
    name: 'Spoofed admin email (email_verified: false)',
    auth: { uid: 'spoof-1', email: 'hertznel@gmail.com', email_verified: false },
    op: 'create',
    path: 'songs/song-1',
    expect: 'PERMISSION_DENIED'
  },
  {
    id: 4,
    name: 'Non-admin user updates a song',
    auth: { uid: 'user-1', email: 'player@example.com', email_verified: true },
    op: 'update',
    path: 'songs/song-1',
    expect: 'PERMISSION_DENIED'
  },
  {
    id: 5,
    name: 'Shadow field isAdmin on user profile create',
    auth: { uid: 'user-1', email: 'player@example.com', email_verified: true },
    op: 'create',
    path: 'users/user-1',
    data: { uid: 'user-1', email: 'player@example.com', displayName: 'Player', isAdmin: true },
    expect: 'PERMISSION_DENIED'
  },
  {
    id: 6,
    name: 'Self-write to /admins registry',
    auth: { uid: 'user-1', email: 'player@example.com', email_verified: true },
    op: 'create',
    path: 'admins/user-1',
    data: { enabled: true },
    expect: 'PERMISSION_DENIED'
  },
  {
    id: 7,
    name: 'Cross-user PII profile read',
    auth: { uid: 'user-2', email: 'other@example.com', email_verified: true },
    op: 'get',
    path: 'users/user-1',
    expect: 'PERMISSION_DENIED'
  },
  {
    id: 8,
    name: 'Unverified email favorites a song',
    auth: { uid: 'user-1', email: 'player@example.com', email_verified: false },
    op: 'create',
    path: 'users/user-1/favorites/song-1',
    expect: 'PERMISSION_DENIED'
  },
  {
    id: 9,
    name: 'Orphan favorite for nonexistent song',
    auth: { uid: 'user-1', email: 'player@example.com', email_verified: true },
    op: 'create',
    path: 'users/user-1/favorites/missing-song',
    expect: 'PERMISSION_DENIED'
  },
  {
    id: 10,
    name: 'Cross-user playlist hijack',
    auth: { uid: 'user-2', email: 'other@example.com', email_verified: true },
    op: 'create',
    path: 'users/user-1/playlists/pl-1',
    data: { ownerId: 'user-2', name: 'Hijacked', note: '', songIds: [] },
    expect: 'PERMISSION_DENIED'
  },
  {
    id: 11,
    name: 'Oversized playlist songIds (> 100)',
    auth: { uid: 'user-1', email: 'player@example.com', email_verified: true },
    op: 'create',
    path: 'users/user-1/playlists/pl-big',
    data: { ownerId: 'user-1', name: 'Huge', note: '', songIds: Array.from({ length: 101 }, (_, i) => `s${i}`) },
    expect: 'PERMISSION_DENIED'
  },
  {
    id: 12,
    name: 'Poisoned document ID or forged timestamp',
    auth: { uid: 'user-1', email: 'player@example.com', email_verified: true },
    op: 'create',
    path: 'users/user-1/playlists/bad id!',
    data: { ownerId: 'user-1', name: 'Bad', note: '', songIds: [] },
    expect: 'PERMISSION_DENIED'
  }
];
