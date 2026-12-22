// Traditional public-domain hymns & Christmas carols transcribed from the uploaded chord book.
// Formatted with [chord] inline markers compiled to monospace chord-above-lyric sheets
// matching AeChord's exact saved song format (transpose, simplify, and chord diagrams supported).
// Chords are included on every verse, aligned to match Verse 1's key and progression.

function compileSheet(raw) {
  return raw
    .trim()
    .split('\n')
    .map((line) => {
      if (!line.includes('[')) return line;
      let top = '';
      let words = '';
      for (const part of line.split(/(\[[^\]]+\])/)) {
        if (part[0] === '[') {
          if (top && top.length >= words.length) {
            words = words.padEnd(top.length + 1);
          }
          top = top.padEnd(words.length) + part.slice(1, -1);
        } else {
          words += part;
        }
      }
      return top.trimEnd() + '\n' + words.trimEnd();
    })
    .join('\n');
}

const RAW_HYMNS = [
  {
    title: 'A Mighty Fortress',
    artist: 'Martin Luther, 1529',
    body: `Verse 1
[C]A mighty [G]fortress [Am]is our [G]God,
[Em]a bul[C]wark ne[Dm]ver [C]failing;
[C]Our helper [G]He, a[Am]mid the [G]flood,
[Am]of [Em]mortal [C]ills pre[Dm]vail[C]ing:
[Am]For still our [D7]an[G]cient foe,
[G]doth seek [F]to work [Am]us woe;
[Am]His craft and [D7]power [G]are great,
[F]and, armed with [Dm]cruel [E]hate,
[Am]On [Em]earth is [C]not his [Dm]eq[C]ual.

Verse 2
[C]Did we in [G]our own [Am]strength con[G]fide,
[Em]Our stri[C]ving would [Dm]be [C]losing;
[C]Were not the [G]right Man [Am]on our [G]side,
[Am]The [Em]Man of [C]God's own [Dm]choo[C]sing:
[Am]Dost ask who [D7]that [G]may be?
[G]Christ Je[F]sus, it [Am]is He;
[Am]Lord Saba[D7]oth His [G]Name,
[F]From age to [Dm]age the [E]same,
[Am]And [Em]He must [C]win the [Dm]bat[C]tle.

Verse 3
[C]That word a[G]bove all [Am]earthly [G]powers,
[Em]No thanks [C]to them, [Dm]a[C]bideth;
[C]The Spirit [G]and the [Am]gifts are [G]ours
[Am]Through [Em]Him who [C]with us [Dm]si[C]deth:
[Am]Let goods and [D7]kin[G]dred go,
[G]This mor[F]tal life [Am]also;
[Am]The body [D7]they may [G]kill:
[F]God's truth a[Dm]bideth [E]still,
[Am]His [Em]Kingdom [C]is for[Dm]ev[C]er.`
  },
  {
    title: 'All Creatures Of Our God And King',
    artist: 'St. Francis of Assisi, 1225',
    body: `Verse 1
[D]All creatures of our God and [A]King
[D]Lift up your voice and with us [A]sing
[D]Oh, [G]praise [D]Him, Al[E]le[A]luia
[D]Thou burning sun with golden [A]beam
[D]Thou silver [G]moon with [D]softer [A]gleam
[G]Oh, praise [D]Him, [G]Oh, [A7]praise [D]Him
[Bm]Al[D]le[A]lu[D]ia, [A]Alle[G]lu[A7]ia, Alle[D]luia

Verse 2
[D]Thou rushing wind that art so [A]strong
[D]Ye clouds that sail in heav'n a[A]long
[D]Oh, [G]praise [D]Him, Al[E]le[A]luia
[D]Thou rising moon in praise re[A]joice
[D]Ye lights of [G]evening [D]find a [A]voice
[G]Oh, praise [D]Him, [G]Oh, [A7]praise [D]Him
[Bm]Al[D]le[A]lu[D]ia, [A]Alle[G]lu[A7]ia, Alle[D]luia

Verse 3
[D]Let all things their cre[A]ator bless
[D]And worship Him in humble[A]ness
[D]Oh, [G]praise [D]Him, Al[E]le[A]luia
[D]Praise, praise the Father praise the [A]Son
[D]And praise the [G]Spirit [D]three in [A]one
[G]Oh, praise [D]Him, [G]Oh, [A7]praise [D]Him
[Bm]Al[D]le[A]lu[D]ia, [A]Alle[G]lu[A7]ia, Alle[D]luia

Verse 4
[D]Praise, praise the Father praise the [A]Son
[D]And praise the [G]Spirit [D]three in [A]one
[G]Oh, praise [D]Him, [G]Oh, [A7]praise [D]Him
[Bm]Al[D]le[A]lu[D]ia, [A]Alle[G]lu[A7]ia, Alle[D]luia`
  },
  {
    title: 'All Hail The Power Of Jesus Name',
    artist: 'Edward Perronet, 1779',
    body: `Verse 1
[E]All hail the pow'r of [Bsus]Jesus' Name!
Let angels prostrate [E]fall;
[E]Bring forth the royal diadem,
And crown Him [C#m]Lord of [Bsus]all!

Verse 2
[E]Ye chosen seed of [Bsus]Israel's race,
Ye ransomed from the [E]fall,
[E]Hail Him Who saves you by His grace,
And crown Him [C#m]Lord of [Bsus]all!

Verse 3
[E]Let every kindred, [Bsus]every tribe,
On this terrestrial [E]ball,
[E]To Him all majesty ascribe,
And crown Him [C#m]Lord of [Bsus]all!

Verse 4
[E]Oh, that with yonder [Bsus]sacred throng
We at His feet may [E]fall!
[E]We'll join the everlasting song,
And crown Him [C#m]Lord of [Bsus]all!`
  },
  {
    title: 'Amazing Grace',
    artist: 'John Newton, 1779',
    body: `Verse 1
[G]Amazing grace! How [C]sweet the [G]sound
That saved a wretch like [D]me!
I [G]once was lost, but [C]now am [G]found;
Was [Em]blind, but [D]now I [G]see.

Verse 2
[G]'Twas grace that taught my [C]heart to [G]fear,
And grace my fears re[D]lieved;
How [G]precious did that [C]grace ap[G]pear
The [Em]hour I [D]first be[G]lieved.

Verse 3
[G]Through many dangers, [C]toils and [G]snares,
I have already [D]come;
'Tis [G]grace hath brought me [C]safe thus [G]far,
And [Em]grace will [D]lead me [G]home.

Verse 4
[G]The Lord has promised [C]good to [G]me,
His Word my hope se[D]cures;
He [G]will my Shield and [C]Portion [G]be,
As [Em]long as [D]life en[G]dures.

Verse 5
[G]When we've been there ten [C]thousand [G]years,
Bright shining as the [D]sun,
We've [G]no less days to [C]sing God's [G]praise
Than [Em]when we'd [D]first be[G]gun.`
  },
  {
    title: 'And Can It Be',
    artist: 'Charles Wesley, 1738',
    body: `Verse 1
[G]And can [D]it [G]be that [Am]I [D7]should [G]gain
An [C]int'[D]rest [G]in [D7]the [D]Savior's [A7]blood? [D]
[D]Died He for [G]me, who [D]caused His [G]pain? [D]
For [G]me, [C]who Him [G]to [C]death [G]pur[D7]sued? [G]
[G]Amazing [D]love! how [G]can [D]it [G]be [C] [A] [D]
That [C]Thou, my [G]God, [Am]should [G]die [D7]for [G]me?

Chorus
[G]Amazing [D]love! how can it [D7]be [G]
That [C]Thou, my [G]God, [Am]should [G]die [D7]for [G]me?

Verse 2
[G]He left [D]His [G]Father's [Am]throne [D7]a[G]bove,
So [C]free, [D]so [G]in[D7]fi[D]nite His [A7]grace; [D]
[D]Emptied Him[G]self of [D]all but [G]love, [D]
And [G]bled [C]for A[G]dam's [C]help[G]less [D7]race; [G]
[G]'Tis mercy [D]all, im[G]mense [D]and [G]free; [C] [A] [D]
For, [C]O my [G]God, [Am]it [G]found [D7]out [G]me.

Verse 3
[G]Long my [D]im[G]prisoned [Am]spi[D7]rit [G]lay
Fast [C]bound [D]in [G]sin [D7]and [D]nature's [A7]night; [D]
[D]Thine eye dif[G]fused a [D]quick'ning [G]ray, [D]
I [G]woke, [C]the dun[G]geon [C]flamed [G]with [D7]light; [G]
[G]My chains fell [D]off, my [G]heart [D]was [G]free; [C] [A] [D]
I [C]rose, went [G]forth [Am]and [G]fol[D7]lowed [G]Thee.

Verse 4
[G]No con[D]dem[G]nation [Am]now [D7]I [G]dread;
Je[C]sus, [D]and [G]all [D7]in [D]Him is [A7]mine! [D]
[D]Alive in [G]Him, my [D]living [G]Head, [D]
And [G]clothed [C]in right[G]eous[C]ness [G]di[D7]vine, [G]
[G]Bold I ap[D]proach th'e[G]ter[D]nal [G]throne, [C] [A] [D]
And [C]claim the [G]crown, [Am]through [G]Christ [D7]my [G]own.`
  },
  {
    title: 'Are You Washed In The Blood',
    artist: 'Elisha A. Hoffman, 1878',
    body: `Verse 1
[C]Have you been to Jesus
for the cleansing power? [G]
Are you washed in the blood of the Lamb?
Are you [C]fully trusting in His [F]grace this hour?
Are you [C]washed in the [G]blood of the [C]Lamb?

Chorus
Are you [C]washed in the [F]blood,
In the [C]soul-cleansing blood of the [G]Lamb?
Are your [C]garments spotless
are they [F]white as snow?
Are you [C]washed in the [G]blood of the [C]Lamb?

Verse 2
[C]Are you walking daily by the Savior's side? [G]
Are you washed in the blood of the Lamb?
Do you [C]rest each moment in the [F]Crucified?
Are you [C]washed in the [G]blood of the [C]Lamb?

Verse 3
[C]Lay aside your garments
that are stained with sin [G]
And be washed in the blood of the Lamb.
There's a [C]fountain flowing for the [F]soul unclean.
O, be [C]washed in the [G]blood of the [C]Lamb!`
  },
  {
    title: 'At The Cross',
    artist: 'Isaac Watts, 1707 / Ralph E. Hudson, 1885',
    body: `Verse 1
[D]Alas! and did my Savior bleed
And [G]did my [A]Sov'[D]reign [A]die?
[D]Would He devote that sacred [G]head [D]
For [Em]such a [D]worm [A]as [D]I?

Chorus
[D]At the cross, at the cross where I first saw the [A]
[D]light, and the [A]burden of my heart rolled [D]away,
It was [G]there by faith I received my [D]sight,
And [Em]now I am [A]happy all the [D]day!

Verse 2
[D]Was it for crimes that I had done
He [G]groaned up[A]on [D]the [A]tree?
[D]Amazing pity! Grace un[G]known! [D]
And [Em]love be[D]yond [A]de[D]gree!

Verse 3
[D]Well might the sun in darkness hide
And [G]shut his [A]glo[D]ries [A]in,
[D]When Christ, the mighty Maker [G]died, [D]
For [Em]man the [D]crea[A]ture's [D]sin.

Verse 4
[D]But drops of grief can ne'er repay
The [G]debt of [A]love [D]I [A]owe:
[D]Here, Lord, I give myself a[G]way, [D]
'Tis [Em]all that [D]I [A]can [D]do.`
  },
  {
    title: 'Be Thou My Vision',
    artist: 'Dallan Forgaill / Eleanor Hull',
    body: `Verse 1
[D]Be Thou my [Bm]vision, O [G]Lord of [A]my [D]heart;
[A]Naught be all [D]else to me, [Bm]save that Thou [A]art;
[G]Thou my best [Bm]thought, by [D]day [A]or [G]by [A]night,
[D]Waking or [Bm]sleeping, Thy [G]presence [A]my [D]light.

Verse 2
[D]Be Thou my [Bm]Wisdom, and [G]Thou my [A]true [D]Word;
[A]I ever [D]with Thee and [Bm]Thou with me, [A]Lord;
[G]Thou my great [Bm]Father, I [D]Thy [A]true [G]son; [A]
[D]Thou in me [Bm]dwelling, and [G]I with [A]Thee [D]one.

Verse 3
[D]Riches I [Bm]heed not, nor [G]man's emp[A]ty [D]praise,
[A]Thou mine In[D]heritance, [Bm]now and al[A]ways:
[G]Thou and Thou [Bm]only, [D]first [A]in [G]my [A]heart,
[D]High King of [Bm]Heaven, my [G]Treasure [A]Thou [D]art.

Verse 4
[D]High King of [Bm]Heaven, my [G]victo[A]ry [D]won,
[A]May I reach [D]Heaven's joys, [Bm]O bright Heav'n's [A]Sun!
[G]Heart of my [Bm]own heart, what[D]e'er [A]be[G]fall, [A]
[D]Still be my [Bm]Vision, O [G]Ruler [A]of [D]all.`
  },
  {
    title: 'Blessed Assurance',
    artist: 'Fanny Crosby, 1873',
    body: `Verse 1
[C]Blessed as[F]surance, Jesus is [C]mine!
Oh what a [G]foretaste of [D7]glory di[G]vine!
[C]Heir of sal[F]vation, purchase of [C]God,
Born of His [F]Spirit, [G7]washed in His [C]blood.

Chorus
[C]This is my [F]story, this is my [C]song,
Praising my [F]Sav[Am]ior [D7]all the day [G]long. [G7]
[C]This is my [F]story, this is my [C]song,
Praising my [F]Savior [G7]all the day [C]long.

Verse 2
[C]Perfect sub[F]mission, perfect de[C]light,
Visions of [G]rapture now [D7]burst on my [G]sight;
[C]Angels de[F]scending bring from a[C]bove
Echoes of [F]mercy, [G7]whispers of [C]love.

Verse 3
[C]Perfect sub[F]mission, all is at [C]rest,
I in my [G]Savior am [D7]happy and [G]blest;
[C]Watching and [F]waiting, looking a[C]bove,
Filled with His [F]goodness, [G7]lost in His [C]love.`
  },
  {
    title: 'Christ The Lord Is Risen Today',
    artist: 'Charles Wesley, 1739',
    body: `Verse 1
[C]Christ the Lord is [F]ris'n to[C]day, Al[Dm7]le[C]lu[G]ia! [C]
[F]Sons of [C]men and [Dm7]angels [G]say, [C]Al[Dm7]le[C]lu[G]ia! [C]
[G]Raise [D7]your [G]joys and [C]triumphs [G7]high, [C]Al[G]le[Am]lu[G]ia! [D7] [G]
[G7]Sing, ye [C]heav'ns, and [F]earth, re[C]ply, [C]Al[Dm7]le[C]lu[G]ia! [C]

Verse 2
[C]Lives again our [F]glorious [C]King, Al[Dm7]le[C]lu[G]ia! [C]
[F]Where, O [C]death, is [Dm7]now thy [G]sting? [C]Al[Dm7]le[C]lu[G]ia! [C]
[G]Once [D7]He [G]died our [C]souls to [G7]save, [C]Al[G]le[Am]lu[G]ia! [D7] [G]
[G7]Where thy [C]victo[F]ry, O [C]grave? [C]Al[Dm7]le[C]lu[G]ia! [C]

Verse 3
[C]Love's redeeming [F]work is [C]done, Al[Dm7]le[C]lu[G]ia! [C]
[F]Fought the [C]fight, the [Dm7]battle [G]won, [C]Al[Dm7]le[C]lu[G]ia! [C]
[G]Death [D7]in [G]vain for[C]bids His [G7]rise, [C]Al[G]le[Am]lu[G]ia! [D7] [G]
[G7]Christ hath [C]opened [F]para[C]dise, [C]Al[Dm7]le[C]lu[G]ia! [C]

Verse 4
[C]Soar we now where [F]Christ hath [C]led, Al[Dm7]le[C]lu[G]ia! [C]
[F]Foll'wing [C]our ex[Dm7]alted [G]Head, [C]Al[Dm7]le[C]lu[G]ia! [C]
[G]Made [D7]like [G]Him, like [C]Him we [G7]rise, [C]Al[G]le[Am]lu[G]ia! [D7] [G]
[G7]Ours the [C]cross, the [F]grave, the [C]skies, [C]Al[Dm7]le[C]lu[G]ia! [C]`
  },
  {
    title: 'Come Thou Fount Of Every Blessing',
    artist: 'Robert Robinson, 1758',
    body: `Verse 1
[D]Come, Thou fount of every [A]blessing,
[D]Tune my heart to [G]sing Thy [D]grace,
Streams of mercy, never [A]ceasing,
[D]Call for [G]songs of loudest [D]praise.
[D]Teach me [F#m]some me[G]lodious [D]sonnet
Sung by [F#m]flaming [G]tongues [A7]a[D]bove,
[D]Praise the mount, I'm fixed u[A]pon it,
[D]Mount of [G]Thy redeeming [D]love.

Verse 2
[D]Here I raise my Ebe[A]nezer,
[D]Hither by Thy [G]help I've [D]come,
And I hope, by Thy good [A]pleasure,
[D]Safely [G]to arrive at [D]home.
[D]Jesus [F#m]sought me [G]when a [D]stranger,
Wandering [F#m]from the [G]fold [A7]of [D]God,
[D]He, to rescue me from [A]danger,
[D]Inter[G]posed His precious [D]blood.

Verse 3
[D]Oh, to grace how great a [A]debtor
[D]Daily I'm con[G]strained to [D]be,
Let that grace now like a [A]fetter
[D]Bind my [G]wandering heart to [D]Thee:
[D]Prone to [F#m]wander, [G]Lord, I [D]feel it,
Prone to [F#m]leave the [G]God [A7]I [D]love.
[D]Here's my heart, oh, take and [A]seal it,
[D]Seal it [G]for Thy courts a[D]bove.`
  },
  {
    title: 'Crown Him With Many Crowns',
    artist: 'Matthew Bridges, 1851',
    body: `Verse 1
[C]Crown Him with [Am]many [F]crowns,
The [Em]Lamb u[F]pon His [Gsus]throne; [G]
[G]Hark! [C]How the heav'nly [Am]anthem [D]drowns [G]
All [C]music [G]but [D]its [G]own! [G7]
[C]Awake, my soul and [F]sing
Of Him Who [D]died for [G]thee, [G7]
And [C]hail Him [F]as thy [Dm7]matchless [C]King
Through [Dm7]all e[Gsus]ter[C]ni[Gsus]ty.

Verse 2
[C]Crown Him the [Am]Lord of [F]love!
Be[Em]hold His [F]hands and [Gsus]side— [G]
[G]Rich [C]wounds, yet visi[Am]ble a[D]bove, [G]
In [C]beauty [G]glo[D]ri[G]fied. [G7]
[C]No angel in the [F]sky
Can fully [D]bear that [G]sight, [G7]
But [C]downward [F]bends His [Dm7]wond'ring [C]eye
At [Dm7]myste[Gsus]ries [C]so [Gsus]bright.

Verse 3
[C]Crown Him the [Am]Lord of [F]life!
Who [Em]triumphed [F]o'er the [Gsus]grave, [G]
[G]Who [C]rose victo[Am]rious in the [D]strife [G]
For [C]those He [G]came [D]to [G]save. [G7]
[C]His glories now we [F]sing,
Who died, and [D]rose on [G]high, [G7]
Who [C]died e[F]ternal [Dm7]life to [C]bring,
And [Dm7]lives that [Gsus]death [C]may [Gsus]die.

Verse 4
[C]Crown Him the [Am]Lord of [F]heav'n!
One [Em]with the [F]Father [Gsus]known, [G]
[G]One [C]with the Spirit [Am]through Him [D]giv'n [G]
From [C]yonder [G]glo[D]rious [G]throne, [G7]
[C]To Thee be endless [F]praise,
For Thou for [D]us hast [G]died; [G7]
Be [C]Thou, O [F]Lord, through [Dm7]endless [C]days
A[Dm7]dored and [Gsus]mag[C]ni[Gsus]fied.`
  },
  {
    title: 'Doxology',
    artist: 'Thomas Ken, 1674',
    body: `Verse
[D]Praise God, from [F#m]Whom [Bm]all [A]bless[D]ings [A7]flow; [D]
[D]Praise Him, all [A]crea[Bm]tures [Em]here [D]be[A7]low;
[D]Praise [A7]Him [D]a[A7]bove, [Bm]ye [G]heav'n[A7]ly [D]host;
[F#m]Praise [Bm]Father, [Em]Son, and [D]Ho[A7]ly [D]Ghost.`
  },
  {
    title: 'Fairest Lord Jesus',
    artist: 'Munster Gesangbuch, 1677',
    body: `Verse 1
[D]Fairest Lord [Em]Je[A7]sus; [D]Ruler of [Em]all [D]nature
[D]O [G]Thou of [D]God [G]and [D]man [G]the [D]Son. [E]
[D]Thee [G]will [D]I [Em]cher[A7]ish; Thee will I [D]honor,
[D]Thou my soul's [G]glory, [D]joy, [A7]and [D]crown.

Verse 2
[D]Fair are the [Em]mea[A7]dows; [D]Fairer still the [Em]wood[D]lands,
[D]Robed [G]in the [D]bloom[G]ing [D]garb [G]of [D]spring. [E]
[D]Je[G]sus [D]is [Em]fair[A7]er, Jesus is [D]purer,
[D]Who makes the [G]woeful [D]heart [A7]to [D]sing.

Verse 3
[D]Fair is the [Em]sun[A7]shine, [D]Fairer still the [Em]moon[D]light,
[D]And [G]all the [D]twink[G]ling, [D]star[G]ry [D]host. [E]
[D]Je[G]sus [D]shines [Em]bright[A7]er, Jesus shines [D]purer,
[D]Than all the [G]angels [D]Heav'n [A7]can [D]boast.

Verse 4
[D]Beautiful [Em]Sav[A7]ior! [D]Lord of the [Em]na[D]tions!
[D]Son [G]of [D]God [G]and [D]Son [G]of [D]man! [E]
[D]Glo[G]ry [D]and [Em]hon[A7]or, praise ado[D]ration,
[D]Now and for[G]ever[D]more [A7]be [D]Thine!`
  },
  {
    title: 'Great Is Thy Faithfulness',
    artist: 'Thomas Chisholm, 1923',
    body: `Verse 1
[D]Great is thy [G]faithfulness, [A7]O God my [D]Father;
[G]There is no [D]shadow of [E]turning with [A]thee;
[A7]Thou changest [D]not, thy com[D]passions, they [Em7]fail
[B]Not; as thou [D]hast been thou [A]for[A7]ever wilt [A]be.

Chorus
[A]Great is thy [D]faithfulness!
[B]Great is thy [Em]faithfulness!
[A7]Morning by [D]morning new [A]mercies I [E]see;
[A7]All I have [D]needed thy hand hath [Em7]provided;
[B]Great is thy [D]faithfulness, [A7]Lord, unto [D]me!

Verse 2
[D]Summer and [G]winter and [A7]springtime and [D]harvest,
[G]Sun, moon and [D]stars in their [E]courses a[A]bove,
[A7]Join with all [D]nature in [D]manifold [Em7]witness
[B]To thy great [D]faithfulness, [A]mer[A7]cy and [A]love.

Verse 3
[D]Pardon for [G]sin and a [A7]peace that en[D]dureth
[G]Thy own dear [D]presence to [E]cheer and to [A]guide;
[A7]Strength for to[D]day and bright [D]hope for to[Em7]morrow,
[B]Blessings all [D]mine, with ten [A]thou[A7]sand be[A]side!`
  },
  {
    title: 'Have Thine Own Way Lord',
    artist: 'Adelaide A. Pollard, 1902',
    body: `Verse 1
[E]Have Thine own [A]way [E]Lord
Have Thine own [B]way
Thou art the potter I am the [E]clay
Mold me and [A]make [E]me after Thy [A]will
[E]While I am [B]waiting yielded and [E]still

Verse 2
[E]Have Thine own [A]way [E]Lord
Have Thine own [B]way
Search me and try me Master to[E]day
Whiter than [A]snow [E]Lord wash me just [A]now
[E]As in Thy [B]presence humbly I [E]bow

Verse 3
[E]Have Thine own [A]way [E]Lord
Have Thine own [B]way
Hold over my being absolute [E]sway
Filled with Thy [A]spir[E]it till all can [A]see
[E]Christ only [B]always living in [E]me`
  },
  {
    title: 'Holy, Holy, Holy',
    artist: 'Reginald Heber, 1826',
    body: `Verse 1
[D]Holy, [Bm]holy, [A]ho[D]ly! [G]Lord God Al[D]mighty!
[A]Early in the [Bm]morn[A]ing
our [E]song shall rise to [A]Thee;
[D]Holy, [Bm]holy, [A]ho[D]ly, [G]merciful and [D]mighty!
[Bm]God in three [G]Per[D]sons, [Em]blessed [A]Trini[D]ty!

Verse 2
[D]Holy, [Bm]holy, [A]ho[D]ly! [G]All the saints a[D]dore Thee,
[A]Casting down their [Bm]gold[A]en crowns
a[E]round the glassy [A]sea;
[D]Cherubim and [Bm]ser[A]a[D]phim [G]falling down be[D]fore Thee,
[Bm]Who was, and [G]is, [D]and [Em]ever[A]more shall [D]be.

Verse 3
[D]Holy, [Bm]holy, [A]ho[D]ly! [G]though the darkness [D]hide Thee,
[A]Though the eye of [Bm]sin[A]ful man
Thy [E]glory may not [A]see.
[D]Only [Bm]Thou art [A]ho[D]ly; [G]there is none be[D]side Thee,
[Bm]Perfect in [G]pow[D]er, in [Em]love, and [A]puri[D]ty.

Verse 4
[D]Holy, [Bm]holy, [A]ho[D]ly! [G]Lord God Al[D]mighty!
[A]All Thy works shall [Bm]praise [A]Thy Name,
in [E]earth, and sky, and [A]sea;
[D]Holy, [Bm]holy, [A]ho[D]ly; [G]merciful and [D]mighty!
[Bm]God in three [G]Per[D]sons, [Em]blessed [A]Trini[D]ty!`
  },
  {
    title: 'I Have Decided To Follow Jesus',
    artist: 'Traditional Hymn',
    body: `Verse 1
[G]I have decided to follow Jesus
I have [C]decided to follow [G]Jesus
I have decided to follow Jesus
[D7]No turning back, no turning [G]back

Verse 2
[G]Though none go with me, still I will follow
Though none go [C]with me, still I will [G]follow
Though none go with me, still I will follow
[D7]No turning back, no turning [G]back

Verse 3
[G]The world behind me, the cross before me
The world be[C]hind me, the cross be[G]fore me
The world behind me, the cross before me
[D7]No turning back, no turning [G]back`
  },
  {
    title: 'I Stand Amazed',
    artist: 'Charles H. Gabriel, 1905',
    body: `Verse 1
[E]I stand amazed in the presence
Of [A]Jesus the [E]Naza[A]rene, And wonder how He
[E]could love [A]me, A [B]sinner, condemned, un[E]clean.

Chorus
[E]O how marvelous! O how wonderful! And [B]my
song shall ever [E]be: O how marvelous! O how [B]
[F#m]wonder[E]ful! Is my [B]Savior's love for [E]me!

Verse 2
[E]He took my sins and my sorrows,
He [A]made them His [E]very [A]own; He bore the burden
[E]to Cal[A]vary, And [B]suffered and died a[E]lone.

Verse 3
[E]When with the ransomed in glory
His [A]face I at [E]last shall [A]see, 'Twill be my joy through
[E]the ag[A]es To [B]sing of His love for [E]me.`
  },
  {
    title: 'I Surrender All',
    artist: 'Judson W. Van DeVenter, 1896',
    body: `Verse 1
[D]All to Jesus [A]I surrender,
[G]all to Him I [A]freely [D]give.
[D]I will ever [A]love and trust Him,
[G]in His presence [A]daily [D]live.

Chorus
[D]I sur[Em]render [A]all, I surrender [D]all.
[D]All to Thee my [D/F#]blessed [G]Sav[A]ior, I surrender [D]all.

Verse 2
[D]All to Jesus [A]I surrender,
[G]humbly at His [A]feet I [D]bow.
[D]Worldly pleasures [A]all forsaken,
[G]take me Jesus [A]take me [D]now.

Verse 3
[D]All to Jesus [A]I surrender,
[G]make me, Savior, [A]wholly [D]Thine.
[D]May Thy Holy [A]Spirit fill me,
[G]may I know Thy [A]power di[D]vine.

Verse 4
[D]All to Jesus [A]I surrender,
[G]Lord I give my[A]self to [D]Thee.
[D]Fill me with Thy [A]love and power.
[G]Let Thy blessings [A]fall on [D]me.`
  },
  {
    title: 'It Is Well With My Soul',
    artist: 'Horatio Spafford, 1873',
    body: `Verse 1
When [C]peace, like a [G]river, at[Dm]tendeth my [C]way,
When [Am]sorrows like [G]sea [D]billows [G]roll;
What[G]ever [C]my lot, Thou [F]hast taught [D]me to [G]say,
It is [C]well, it is [F]well [G]with my [C]soul.

Chorus
[C]It is well (it is [G]well)
With my soul (with my [C]soul)
It is [F]well, it is [C]well [G]with my [C]soul.

Verse 2
Though [C]Satan should [G]buffet, though [Dm]trials should [C]come,
Let [Am]this blest as[G]surance [D]con[G]trol,
That [G]Christ has [C]regarded my [F]help[D]less e[G]state,
And hath [C]shed His own [F]blood [G]for my [C]soul.

Verse 3
My [C]sin, oh, the [G]bliss of this [Dm]glorious [C]thought!
My [Am]sin, not in [G]part but [D]the [G]whole,
It was [G]nailed to [C]His cross, and [F]I bear [D]it no [G]more,
Bless the [C]Lord, bless the [F]Lord, [G]O my [C]soul!`
  },
  {
    title: 'Jesus Paid It All',
    artist: 'Elvina M. Hall, 1865',
    body: `Verse 1
[G]I hear the Savior say,
"Thy [D]strength indeed is [G]small;
Child of [Em]weakness, watch and [C]pray,
[G]Find in Me [D]thine all in [G]all."

Chorus
[G]Jesus paid it [Em]all, [G]all to Him I [D]owe;
[G]Sin had left a [G/B]crimson [C]stain,
He [G]washed it [D]white as [G]snow.

Verse 2
[G]Lord, now indeed I find
Thy [D]power and Thine a[G]lone,
Can [Em]change the leper's [C]spots
and [G]melt the [D]heart of [G]stone.

Verse 3
[G]And when before the throne
I [D]stand in Him com[G]plete,
"Jesus [Em]died my soul to [C]save,"
my [G]lips shall [D]still re[G]peat.`
  },
  {
    title: 'Joyful, Joyful We Adore Thee',
    artist: 'Henry van Dyke, 1907',
    body: `Verse 1
[E]Joyful, joyful, we a[B]dore thee
[E]God of [C#m]glory, lord of [B]love
[E]Hearts unfold like [B]flowers before thee
[E]Opening [B]to the sun a[E]bove
[B]Melt the [E]clouds of [B]sin and [E]sadness
[B]Drive the [E]dark of [C#m]doubt a[B]way
[E]Giver of im[B]mortal gladness
[E]Fill us [B]with the light of [E]day

Verse 2
[E]All thy work with [B]joy surround thee
[E]Earth and [C#m]heaven re[B]flect thy rays
[E]Stars and angels [B]sing around thee
[E]Center [B]of unbroken [E]praise
[B]Field and [E]forest, [B]vale and [E]mountain
[B]Chanting [E]bird and [C#m]flowing [B]fountain
[E]Call us [B]to rejoice in [E]thee

Verse 3
[E]Mortals, join the [B]mighty chorus:
[E]Which the [C#m]morning [B]stars began
[E]Father love is [B]reigning o'er us
[E]Brother [B]love binds man to [E]man
[B]Ever [E]singing, [B]march we [E]onward
[B]Victors [E]in the [C#m]midst of [B]strife
[E]Joyful music [B]leads us sunward
[E]In the [B]triumph song of [E]life`
  },
  {
    title: 'Leaning On The Everlasting Arms',
    artist: 'Elisha A. Hoffman, 1887',
    body: `Verse 1
[G]What a fellowship, [C]What a joy divine
[G]Leaning on the ever[D7]lasting arms
[G]What a blessedness, [C]what a peace that's mine
[G]Leaning on the ever[D]lasting [G]arms

Chorus
[G]Leaning, [C]leaning, [G]safe and secure from
[D]all a[G]larms. Leaning, [C]leaning,
[G]Leaning on the ever[D]lasting [G]arms

Verse 2
[G]Oh how sweet to walk [C]in the pilgrim way
[G]Leaning on the ever[D7]lasting arms
[G]Oh how bright the path [C]grows from day to day
[G]Leaning on the ever[D]lasting [G]arms

Verse 3
[G]What have I to dread, [C]what have I to fear
[G]Leaning on the ever[D7]lasting arms
[G]I have blessed peace [C]with my Lord so near
[G]Leaning on the ever[D]lasting [G]arms`
  },
  {
    title: 'My Jesus I Love Thee',
    artist: 'William R. Featherston, 1864',
    body: `Verse 1
[E]My [A]Jesus I [E]love Thee, I [C#m]know [B]Thou art [E]mine
[E]For [A]Thee all the [E]follies of [B]sin I re[E]sign
[E]My [A]gracious Re[B]deemer, my [E]Sav[A]iour [E]art [B]Thou
[E]If [A]ever I [E]loved [C#m]Thee my [E]Je[A]sus [B]'tis [E]now

Verse 2
[E]I [A]love Thee be[E]cause Thou has [C#m]first [B]loved [E]me
[E]And [A]purchased my [E]pardon on [B]Calvary's [E]tree
[E]I [A]love Thee for [B]wearing the [E]thorns [A]on [E]Thy [B]brow
[E]If [A]ever I [E]loved [C#m]Thee my [E]Je[A]sus [B]'tis [E]now

Verse 3
[E]I'll [A]love Thee in [E]life and I [C#m]will love [B]Thee in [E]death
[E]And [A]praise Thee as [E]long as Thou [B]lendest me [E]breath
[E]And [A]say when the [B]death dew lies [E]cold [A]on [E]my [B]brow
[E]If [A]ever I [E]loved [C#m]Thee my [E]Je[A]sus [B]'tis [E]now

Verse 4
[E]In [A]mansions of [E]glory and [C#m]end[B]less de[E]light
[E]I'll [A]ever a[E]dore Thee in [B]heaven so [E]bright
[E]I'll [A]sing with the [B]glittering [E]crown [A]on [E]my [B]brow
[E]If [A]ever I [E]loved [C#m]Thee my [E]Je[A]sus [B]'tis [E]now`
  },
  {
    title: 'Nothing But The Blood Of Jesus',
    artist: 'Robert Lowry, 1876',
    body: `Verse 1
[G]What can wash a[D]way [G]my sin?
Nothing but the [D7]blood of [G]Jesus;
[G]What can make me [D]whole a[G]gain?
Nothing but the [D7]blood of [G]Jesus.

Chorus
[G]Oh! precious [D]is the [G]flow that makes me [D7]white as [G]snow; [D]
[G]No other [D]fount I [G]know, nothing but the
[D7]blood of [G]Jesus.

Verse 2
[G]For my cleansing [D]this [G]I see--
Nothing but the [D7]blood of [G]Jesus!
[G]For my pardon [D]this [G]my plea--
Nothing but the [D7]blood of [G]Jesus!

Verse 3
[G]Nothing can my [D]sin [G]erase
Nothing but the [D7]blood of [G]Jesus!
[G]Naught of works, 'tis [D]all [G]of grace--
Nothing but the [D7]blood of [G]Jesus!

Verse 4
[G]This is all my [D]hope [G]and peace--
Nothing but the [D7]blood of [G]Jesus!
[G]This is all my [D]righ[G]teousness--
Nothing but the [D7]blood of [G]Jesus!`
  },
  {
    title: 'O For A Thousand Tongues To Sing',
    artist: 'Charles Wesley, 1739',
    body: `Verse 1
[D]Oh, for a [A]thousand [D]tongues to [Bm]sing
My [D]great [G]Redeemer's [A]praise
The [D]glories of my [G]God and King
The [D]triumphs [A]of His [D]grace

Verse 2
[D]My gracious [A]Master [D]and my [Bm]God
As[D]sist [G]me to pro[A]claim
To [D]spread through all the [G]earth abroad
The [D]honors [A]of Thy [D]name

Verse 3
[D]Jesus, the [A]name that [D]charms our [Bm]fears
That [D]bids [G]our sorrows [A]cease
'Tis [D]music in the [G]sinner's ears
'Tis [D]life and [A]health and [D]peace

Verse 4
[D]He breaks the [A]power of [D]canceled [Bm]sin
He [D]sets [G]the pris'ners [A]free
His [D]blood can make the [G]foulest clean
His [D]blood a[A]vailed for [D]me

Verse 5
[D]He speaks and [A]list'ning [D]to His [Bm]voice
New [D]life [G]the dead re[A]ceive
The [D]mournful broken [G]hearts rejoice
The [D]humble [A]poor be[D]lieve

Verse 6
[D]Glory to [A]God and [D]praise and [Bm]love
Be [D]ev[G]er, ever [A]giv'n
By [D]saints below and [G]saints above
The [D]church in [A]earth and [D]Heav'n`
  },
  {
    title: 'Old Rugged Cross (The)',
    artist: 'George Bennard, 1912',
    body: `Verse 1
[A]On a hill far away, [D]stood an old rugged Cross
The [E7]emblem of suff'ring and [A]shame
[A]And I love that old Cross
Where the [D]dearest and best
For a [E7]world of lost sinners was [A]slain

Chorus
So I'll [E7]cherish the old rugged [A]Cross
Till my [D]trophies at last I lay [A]down
[A]I will cling to the old rugged [D]Cross
And ex[A]change it some [E7]day for a [A]crown

Verse 2
[A]Oh, that old rugged Cross [D]so despised by the world
Has a [E7]wondrous attraction for [A]me
[A]For the dear Lamb of God,
left His [D]Glory above
To [E7]bear it to dark Calva[A]ry

Verse 3
[A]In the old rugged Cross, [D]stain'd with blood so divine
A [E7]wondrous beauty I [A]see
[A]For the dear Lamb of God,
left His [D]Glory above
To [E7]pardon and sanctify [A]me

Verse 4
[A]To the old rugged Cross, [D]I will ever be true
Its [E7]shame and reproach gladly [A]bear
[A]Then He'll call me some day
to my [D]home far away
Where His [E7]glory forever I'll [A]share`
  },
  {
    title: 'Take My Life And Let It Be',
    artist: 'Frances R. Havergal, 1874',
    body: `Verse 1
[G]Take my life and [C]let it [G]be
[Em]Consec[C]rated, [G]Lord, [D]to [G]Thee.
[G]Take my [D]moments [C]and my [G]days,
[C]Let them flow in [G]end[Em]less [D]praise.
[G]Let them [C]flow in [G]end[D]less [G]praise.

Verse 2
[G]Take my hands and [C]let them [G]move
[Em]At the [C]impulse [G]of [D]Thy [G]love.
[G]Take my [D]feet and [C]let them [G]be
[C]Swift and beauti[G]ful [Em]for [D]Thee.
[G]Swift and [C]beauti[G]ful [D]for [G]Thee.

Verse 3
[G]Take my voice and [C]let me [G]sing,
[Em]Always, [C]only [G]for [D]my [G]King.
[G]Take my [D]lips and [C]let them [G]be
[C]Filled with messa[G]ges [Em]from [D]Thee.
[G]Filled with [C]messa[G]ges [D]from [G]Thee.

Verse 4
[G]Take my silver [C]and my [G]gold,
[Em]Not a [C]mite would [G]I [D]with[G]hold.
[G]Take my [D]intel[C]lect and [G]use
[C]Every pow'r as [G]Thou [Em]shalt [D]choose.
[G]Every [C]pow'r as [G]Thou [D]shalt [G]choose.

Verse 5
[G]Take my love, my [C]Lord, I [G]pour
[Em]At Thy [C]feet its [G]trea[D]sure [G]store.
[G]Take my[D]self and [C]I will [G]be
[C]Ever, only, [G]all [Em]for [D]Thee.
[G]Ever, [C]only, [G]all [D]for [G]Thee.`
  },
  {
    title: 'The Love Of God',
    artist: 'Frederick M. Lehman, 1917',
    body: `Verse 1
[C]The love of God is greater far
Than [G]tongue or pen can ever [C]tell;
It goes beyond the highest star,
And [G]reaches to the lowest [C]hell;
The [F]guilty pair, bowed down with [C]care,
God [G]gave His Son to [C]win;
His [F]erring child He recon[C]ciled,
And [G]pardoned from his [C]sin.

Chorus
Oh, [F]love of God, how rich and [C]pure!
How [G]measureless and [C]strong!
It [F]shall forevermore en[C]dure
The [G]saints' and angels' [C]song.

Verse 2
[C]When hoary time shall pass away,
And [G]earthly thrones and kingdoms [C]fall,
When men who here refuse to pray,
On [G]rocks and hills and mountains [C]call,
God's [F]love so sure, shall still en[C]dure,
All [G]measureless and [C]strong;
Re[F]deeming grace to Adam's [C]race—
The [G]saints' and angels' [C]song.

Verse 3
[C]Could we with ink the ocean fill,
And [G]were the skies of parchment [C]made,
Were every stalk on earth a quill,
And [G]every man a scribe by [C]trade;
To [F]write the love of God a[C]bove
Would [G]drain the ocean [C]dry;
Nor [F]could the scroll contain the [C]whole,
Though [G]stretched from sky to [C]sky.`
  },
  {
    title: 'The Solid Rock',
    artist: 'Edward Mote, 1834',
    body: `Verse 1
[F]My hope is built on [C]nothing less
Than [Bb]Jesus' blood and [C]righteous[F]ness;
[F]I dare not trust the [C]sweetest frame,
But [Bb]wholly lean on [C]Jesus' [F]name.

Chorus
On [F]Christ, the solid [Bb]Rock, I stand;
All [F]other ground is sinking [C]sand,
All [F]other [Bb]ground is [F]sink[C]ing [F]sand.

Verse 2
[F]When darkness veils His [C]lovely face,
I [Bb]rest on His un[C]changing [F]grace;
[F]In every high and [C]stormy gale,
My [Bb]anchor holds with[C]in the [F]veil.

Verse 3
[F]His oath, His cove[C]nant, His blood
Sup[Bb]port me in the [C]whelming [F]flood;
[F]When all around my [C]soul gives way,
He [Bb]then is all my [C]hope and [F]stay.

Verse 4
[F]When He shall come with [C]trumpet sound,
Oh, [Bb]may I then in [C]Him be [F]found;
[F]Dressed in His right[C]eousness alone,
Fault[Bb]less to stand be[C]fore the [F]throne.`
  },
  {
    title: 'Tis So Sweet',
    artist: 'Louisa M. R. Stead, 1882',
    body: `Verse 1
[G]'Tis so sweet to [C]trust in [G]Jesus,
Just to take Him at His [D]Word;
[G]Just to rest u[C]pon His [G]promise,
And to [Am]know, "Thus [D]saith the [G]Lord!"

Chorus
[G]Jesus, Jesus, [D]how I trust Him!
[G]How I've proved Him [D]o'er and o'er;
[G]Jesus, Jesus, [C]precious [G]Jesus!
Oh, for [Am]grace to [D]trust Him [G]more!

Verse 2
[G]Oh, how sweet to [C]trust in [G]Jesus,
Just to trust His cleansing [D]blood;
[G]And in simple [C]faith to [G]plunge me
'Neath the [Am]healing, [D]cleansing [G]flood!

Verse 3
[G]Yes, 'tis sweet to [C]trust in [G]Jesus,
Just from sin and self to [D]cease;
[G]Just from Jesus [C]simply [G]taking
Life and [Am]rest, and [D]joy and [G]peace.

Verse 4
[G]I'm so glad I [C]learned to [G]trust Thee,
Precious Jesus, Savior, [D]Friend;
[G]And I know that [C]Thou art [G]with me,
Wilt be [Am]with me [D]to the [G]end.`
  },
  {
    title: 'Turn Your Eyes Upon Jesus',
    artist: 'Helen Howarth Lemmel, 1922',
    body: `Chorus
[D]Turn your [A]eyes u[Bm]pon Je[D]sus,
Look [G]full in His [Em]wonderful [A]face;
And the [D]things of earth
will grow [Bm]strangely [G]dim
In the [D]light of His [G]glory and [D]grace.`
  },
  {
    title: "We've A Story To Tell",
    artist: 'H. Ernest Nichol, 1896',
    body: `Verse 1
[D]We've a story to tell to the nations
That shall turn their hearts to the right,
A [A]story of truth and [D]mercy,
A [Bm]story of [E]peace and [A]light,
A [D]story of [E7]peace and [A]light.

Chorus
For the [A7]darkness shall [D]turn to [A]dawning,
And the [A7]dawning to noonday [D]bright,
And Christ's great [G]kingdom shall come on [D]
[Bm]earth, the [D]kingdom of [G]love [A7]and [D]light.

Verse 2
[D]We've a song to be sung to the nations
That shall lift their hearts to the Lord,
A [A]song that shall conquer [D]evil,
And [Bm]shatter the [E]spear and [A]sword,
And [D]shatter the [E7]spear and [A]sword.

Verse 3
[D]We've a message to give to the nations,
That the Lord who reigneth above
Hath [A]sent us His Son to [D]save us,
And [Bm]show us that [E]God is [A]love,
And [D]show us that [E7]God is [A]love.

Verse 4
[D]We've a Savior to show to the nations
Who the path of sorrow hath trod,
That [A]all of the world's great [D]peoples
May [Bm]come to the [E]truth of [A]God,
May [D]come to the [E7]truth of [A]God!`
  },
  {
    title: 'What A Friend We Have In Jesus',
    artist: 'Joseph Scriven, 1855',
    body: `Verse 1
[D]What a friend we have in [G]Jesus,
[D]All our sins and griefs to [A]bear!
[D]What a privilege to [G]carry
[A]Everything to God in [D]prayer!
[A]Oh, what peace we often [D]forfeit,
[G]Oh, what [D]needless pain we [A]bear,
[D]All because we do not [G]carry
[A]Everything to God in [D]prayer!

Verse 2
[D]Have we trials and temp[G]tations?
[D]Is there trouble any[A]where?
[D]We should never be dis[G]couraged
[A]Take it to the Lord in [D]prayer.
[A]Can we find a friend so [D]faithful,
[G]Who will [D]all our sorrows [A]share?
[D]Jesus knows our every [G]weakness;
[A]Take it to the Lord in [D]prayer.

Verse 3
[D]Are we weak and heavy-[G]laden,
[D]Cumbered with a load of [A]care?
[D]Precious Savior, still our [G]refuge
[A]Take it to the Lord in [D]prayer.
[A]Do thy friends despise, for[D]sake thee?
[G]Take it [D]to the Lord in [A]prayer!
[D]In His arms He'll take and [G]shield thee,
[A]Thou wilt find a solace [D]there.

Verse 4
[D]Blessed Savior, Thou hast [G]promised
[D]Thou wilt all our burdens [A]bear;
[D]May we ever, Lord, be [G]bringing
[A]All to Thee in earnest [D]prayer.
[A]Soon in glory bright, un[D]clouded,
[G]There will [D]be no need for [A]prayer;
[D]Rapture, praise, and endless [G]worship
[A]Will be our sweet portion [D]there.`
  },
  // --- Christmas Hymns & Carols ---
  {
    title: 'Angels We Have Heard On High',
    artist: 'Traditional French Carol',
    body: `Verse 1
[C]Angels we have [G]heard on [C]high;
Sweetly singing [G]o'er the [C]plains.
And the mountains [G]in re[C]ply,
echoing their [G]joyous [C]strains.

Chorus
[C]Glo[A7]r[Dm]i[G]a [C]In [F]ex[G]celsis [G7]deo [C] [G] [C] [F] [G] [G7]
[C]Glo[A7]r[Dm]i[G]a [C]In [F]ex[G]celsis [G7]de[C]o [G] [C] [F] [G] [G7]

Verse 2
[C]Shepherds, why this [G]jubi[C]lee?
Why your joyous [G]strains pro[C]long?
What the gladsome [G]tidings [C]be?
Which inspire your [G]heav'nly [C]song.

Verse 3
[C]Come to Bethle[G]hem and [C]see,
Him whose birth the [G]angels [C]sing.
Come, adore on [G]bended [C]knee
Christ, the Lord, the [G]newborn [C]King.`
  },
  {
    title: 'Away In A Manger',
    artist: 'James R. Murray, 1887',
    body: `Verse 1
[C]Away in a manger, no [F]crib for a [C]bed;
The [G7]little Lord Jesus lay down His sweet [C]head.
The stars in the sky look down [F]where He
[C]lay, The [F]little Lord [C]Jesus a[G7]sleep on the [C]hay.

Verse 2
[C]The cattle are lowing, the [F]baby a[C]wakes;
But [G7]little Lord Jesus, no crying He [C]makes;
I love Thee, Lord Jesus, look down [F]from the
[C]sky; And [F]stay by my [C]cradle 'til [G7]morning is [C]nigh.

Verse 3
[C]Be near me, Lord Jesus, I [F]ask Thee to [C]stay,
close [G7]by me forever, and love me, I [C]pray.
Bless all the dear children in [F]Thy tender
[C]care, and [F]fit us for [C]Heaven to [G7]live with Thee [C]there.`
  },
  {
    title: 'Hark The Herald Angels Sing',
    artist: 'Charles Wesley, 1739',
    body: `Verse 1
[G]Hark the herald angels sing
[D]"Glory to the new born [G]King
[G]Peace on earth and mercy mild
[D]God and sinners recon[G]ciled"
[D]Joyful all ye nations [G]rise.
[D]Join the triumph of the [G]skies
[E]With angelic host pro[C]claim
[G]"Christ is born in [D]Bethle[G]hem"
[E]Hark the herald angels [C]sing
[G]"Glory to the [D]new born [G]King"

Verse 2
[G]Christ, by highest heaven adored;
[D]Christ the everlasting [G]Lord;
[G]Late in time behold Him come,
[D]Offspring of the favored [G]one.
[D]Veiled in flesh, the Godhead [G]see;
[D]hail the incarnate Dei[G]ty
[E]Pleased as man with men to [C]dwell,
[G]Jesus, our Em[D]manu[G]el
[E]Hark the herald angels [C]sing,
[G]"Glory to the [D]new born [G]King"

Verse 3
[G]Hail! the heaven-born Prince of Peace.
[D]Hail the Son of Righteous[G]ness
[G]Light and life to all He brings,
[D]risen with healing in His [G]wings
[D]Mild He lays His glory [G]by,
[D]born that man no more may [G]die
[E]Born to raise the sons of [C]earth,
[G]born to give them [D]second [G]birth
[E]Hark the herald angels [C]sing,
[G]"Glory to the [D]new born [G]King"`
  },
  {
    title: 'It Came Upon A Midnight Clear',
    artist: 'Edmund Sears, 1849',
    body: `Verse 1
[C]It came u[F]pon a midnight [C]clear
that [F]glorious [D7]song of [G7]old.
From [C]angels [F]bending near the [C]earth
to [F]touch their [G7]harps of [C]gold.
[E7]"Peace on the earth, good will to [Am]men
From [G]heaven's [D7]all gracious [G]King;"
The [C]world in [F]solemn stillness [C]lay,
to [F]hear the [G7]angels [C]sing.

Verse 2
[C]Still through the [F]cloven skies they [C]come
with [F]peaceful [D7]wings un[G7]furled,
And [C]still their [F]heavenly music [C]floats
O'er [F]all the [G7]weary [C]world.
[E7]Above its sad and lowly [Am]plains
they [G]bend on [D7]hovering [G]wing;
And [C]ever [F]o'er its Babel [C]sounds
the [F]blessed [G7]angels [C]sing.

Verse 3
[C]O ye, be[F]neath life's crushing [C]load
whose [F]forms are [D7]bending [G7]low,
Who [C]toil a[F]long the climbing [C]way
with [F]painful [G7]steps and [C]slow.
[E7]Look now! For glad and golden [Am]hours
come [G]swiftly [D7]on the [G]wing;
O [C]rest be[F]side the weary [C]road
and [F]hear the [G7]angels [C]sing.`
  },
  {
    title: 'Joy To The World',
    artist: 'Isaac Watts, 1719',
    body: `Verse 1
[D]Joy to the world! The [G]Lord [A7]is [D]come!
Let [G]earth re[A]ceive her [D]King!
Let [G]ev'ry [D]heart pre[G]pare Him [D]room,
[D]and heav'n and nature sing,
[A]and heav'n and nature [A7]sing,
[G]and heav'n and [D]heav'n and [A7]nature [D]sing!

Verse 2
[D]Joy to the world! the [G]Sav[A7]ior [D]reigns;
Let [G]men their [A]songs em[D]ploy;
While [G]field and [D]floods, rocks, [G]hills, and [D]plains
[D]Repeat the sounding joy,
[A]Repeat the sounding [A7]joy,
[G]re[D]peat, repeat the [A7]sounding [D]joy.

Verse 3
[D]He rules the world with [G]truth [A7]and [D]grace.
And [G]makes the [A]nations [D]prove.
The [G]glo[D]ries of His [G]right[D]eousness,
[D]And wonders of His love,
[A]And wonders of His [A7]love,
[G]And won[D]ders, wonders [A7]of His [D]love.`
  },
  {
    title: 'O Come, All Ye Faithful',
    artist: 'John Francis Wade, 1743',
    body: `Verse 1
[G]O come, all ye [D]faithful, [G]Joyful and tri[D]umphant,
[Em]O come [A]ye, O [D]come ye to [A]Beth[A7]le[D]hem.
[G]Come and be[D7]hold [G]Him,
[D]born the [Em]King of [D]angels

Chorus
[G]O come let us adore Him,
[G]O come let us adore Him,
O [D]come let us a[A7]dore [D]Him, [G]Christ [D]the [G]Lord.

Verse 2
[G]Sing, choirs of [D]angels, [G]sing in exul[D]tation,
[Em]sing all [A]ye [D]citizens of [A]heav'n [A7]a[D]bove;
[G]Glory to [D7]God, [G]all
[D]glory [Em]in the [D]highest:

Verse 3
[G]Yea, Lord, we [D]greet Thee, [G]born this holy [D]morning,
[Em]Jesus, [A]to [D]Thee be all [A]glo[A7]ry [D]giv'n;
[G]Word of the [D7]Fa[G]ther
[D]now in [Em]flesh ap[D]pearing:`
  },
  {
    title: 'O Come O Come Emmanuel',
    artist: 'John M. Neale, 1851',
    body: `Verse 1
[Em]O come, O Come, [Am]Emman[Em]uel
and [G]ransom captive [D]Is[Am]ra[Em]el.
That [Am]mourns in lonely [G]exile [D]here,
un[Em]til the Son of [Am]God ap[G]pear.

Chorus
[D]Rejoice! Re[Em]joice!
[Am]Emman[Em]uel shall [G]come to thee, O [D]Is[Am]ra[Em]el!

Verse 2
[Em]O Come, thou Day-spring, [Am]come and [Em]cheer.
Our [G]spirits by Thine [D]ad[Am]vent [Em]here.
Dis[Am]perse the gloomy [G]clouds of [D]night,
and [Em]death's dark shadows [Am]put to [G]flight.

Verse 3
[Em]O Come, thou Wisdom [Am]from on [Em]height
and [G]order all things, [D]far [Am]and [Em]nigh.
To [Am]us the path of [G]knowledge [D]show
and [Em]cause us in her [Am]ways to [G]go.

Verse 4
[Em]O Come, Desire of [Am]nations, [Em]bind
all [G]peoples in one [D]heart [Am]and [Em]mind.
Bid [Am]envy, strife, and [G]quarrels [D]cease;
fill [Em]the whole world with [Am]heaven's [G]peace.`
  },
  {
    title: 'O Holy Night',
    artist: 'Placide Cappeau / John S. Dwight, 1855',
    body: `Verse 1
[C]O holy night, the [F]stars are brightly [C]shining;
It is the night of the [G]dear Savior's [C]birth.
[C]Long lay the world in [F]sin and error [C]pining, [C7]
Till [Em]He appeared and the [B]soul felt its [Em]worth.
A [G]thrill of hope, the [C]weary soul rejoices,
For [G]yonder breaks a new and glorious [C]morn.

Chorus
[Am]Fall on your [Em]knees, Oh, [Dm]hear the angel [Am]voices!
O [C]night [G]di[F]vine, O [C]night when [G]Christ was [C]born!
O [G]night, [G7]O [C]ho[Dm]ly [C]night, O [G]night di[C]vine!`
  },
  {
    title: 'O Little Town Of Bethlehem',
    artist: 'Phillips Brooks, 1868',
    body: `Verse 1
[C]O little town of [F]Bethlehem,
how [C]still we [G]see thee [C]lie
Above thy [A]deep and [Dm]dreamless sleep,
the [C]silent [G]stars go [C]by
Yet [G]in thy [Am]dark streets [E]shining,
the [Am]ever[Dm]lasting [E]light
The [C]hopes and fears of [F]all the years
are [C]met in [G]thee to[C]night

Verse 2
[C]For Christ is born of [F]Mary,
and [C]gathered [G]all a[C]bove
While mortals [A]sleep the [Dm]angels keep
their [C]watch of [G]wond'ring [C]love
O [G]morning [Am]stars to[E]gether,
pro[Am]claim the [Dm]holy [E]birth
And [C]praises sing to [F]God the King,
and [C]peace to [G]men on [C]earth

Verse 3
[C]O holy Child of [F]Bethlehem,
de[C]scend to [G]us we [C]pray
Cast out our [A]sin and [Dm]enter in,
be [C]born in [G]us to[C]day
We [G]hear the [Am]Christmas [E]angels,
the [Am]great glad [Dm]tidings [E]tell
O [C]come to us, a[F]bide with us,
our [C]Lord Im[G]manu[C]el.`
  },
  {
    title: 'Silent Night',
    artist: 'Joseph Mohr, 1818',
    body: `Verse 1
[A]Silent night, holy night. [E7]All is calm, all is [A]bright.
[D]Round yon Virgin, [A]mother and child.
[D]Holy infant so [A]tender and mild,
[E7]Sleep in heavenly [A]peace, sleep in [E7]heavenly [A]peace.

Verse 2
[A]Silent night, holy night. [E7]Shepherds quake at the [A]sight,
[D]Glories stream from [A]heaven afar,
[D]Heavenly hosts sing [A]Alleluia!
[E7]Christ the Saviour is [A]born! Christ the [E7]Saviour is [A]born.

Verse 3
[A]Silent night, holy night. [E7]Son of God, love's pure [A]light.
[D]Radiant beams from [A]Thy holy face,
[D]with the dawn of re[A]deeming grace,
[E7]Jesus Lord at thy [A]birth, Jesus [E7]Lord at thy [A]birth.`
  },
  {
    title: 'The First Noel',
    artist: 'Traditional English Carol',
    body: `Verse 1
[G]The first [D]Noel the [Am]angels did [D]say,
Was to [Em]certain poor [D]shepherds
in [C]fields as they [G]lay;
In fields where [D]they lay [Em]keeping their [D]sheep
On a [Em]cold winter's [D]night that [C]was so [D]deep

Chorus
[G]Noel, [D]Noel, [Em]Noel, [Bm]Noel
[Em]Born is the [D]King of [C]Isra[G]el.`
  },
  {
    title: 'We Three Kings',
    artist: 'John Henry Hopkins Jr., 1857',
    body: `Verse 1
[Em]We three kings of [B]Orient [Em]are;
[Em]Bearing gifts we [B]traverse a[Em]far.
Field and [D]fountain, [G]moor and mountain,
[Am]following [Em]yonder [B]star. [Em]

Chorus
[D]O [D7]star [G]of wonder, star of [C]night, star with [G]
royal [C]beauty [G]bright, [Em]Westward [D]leading [C]still
pro[D]ceeding, [G]guide us to thy [C]perfect [G]light.

Verse 2
[Em]Born a King on [B]Bethlehem's [Em]plain;
[Em]Gold I bring to [B]crown Him a[Em]gain.
King for[D]ever, [G]ceasing never [Am]over [Em]us [B]all to [Em]reign.

Verse 3
[Em]Glorious now be[B]hold Him a[Em]rise,
[Em]King and God and [B]sacri[Em]fice.
Alle[D]luia, [G]alleluia! [Am]Earth to [Em]heav'n re[B]plies. [Em]`
  },
  {
    title: 'What Child Is This?',
    artist: 'William Chatterton Dix, 1865',
    body: `Verse 1
What [Am]Child is [C]this, who [G]laid to [Em]rest,
on [Am]Mary's [F]lap is [E]sleeping?
Whom [Am]angels [C]greet with [G]anthems sweet [C]while
[Am]shepherds [Em]watch are [Am]keeping?

Chorus
[C]This, this is [G]Christ the [Em]King whom shepherds [Am]
[F]guard and [E]angels sing.
[C]Haste, haste to [G]bring Him [Em]laud,
The [Am]Babe, the [E]Son of [Am]Mary.

Verse 2
Why [Am]lies He [C]in such [G]mean e[Em]state
where [Am]ox and [F]ass are [E]feeding?
Good [Am]Christian, [C]fear for [G]sinners here, [C]the
[Am]silent [Em]Word is [Am]pleading.

Verse 3
So [Am]bring Him [C]incense, [G]gold and [Em]myrrh;
Come, [Am]peasant, [F]king, to [E]own Him.
The [Am]King of [C]Kings sal[G]vation brings; [C]let
[Am]loving [Em]hearts en[Am]throne Him.`
  }
];

window.CHORD_BOOK_HYMNS = RAW_HYMNS.map((h) => ({
  title: h.title,
  artist: h.artist,
  text: compileSheet(h.body)
}));
