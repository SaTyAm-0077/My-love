/**
 * CENTRAL EDITABLE CONTENT FILE
 * -----------------------------------------------------------
 * Easily customise every message, gift, hidden note, letter,
 * snowman quote, and optional background music URL here.
 */

export const ASSETS = {
  openingRoom: '/src/assets/images/opening_winter_room_1798197560509.jpg',
  reflectionNightSky: '/src/assets/images/reflection_night_sky_1798197560655.jpg',
  finalWonderlandTree: '/src/assets/images/final_wonderland_tree_1798197561115.jpg',
  snowGlobeCabin: '/src/assets/images/snowglobe_cabin_bg_1798197561365.jpg',
};

/**
 * Optional: paste a direct MP3/OGG URL if you'd like to use your own song.
 * Leave empty ("") to use the built-in gentle winter music-box chimes.
 * Music never autoplays—she can toggle it whenever she wishes.
 */
export const CUSTOM_MUSIC_URL = '';

export const OPENING_COPY = {
  greeting: 'Hey, Arushi. ♡',
  subtitle: 'I made a little something for you.',
  lines: [
    'Another year is coming to an end, and before we step into a new one, I wanted to give you something a little different.',
    'A tiny world filled with little surprises, reminders, memories and a whole lot of love.',
  ],
  ctaLabel: 'Come on in, love ♡',
};

export const TREE_COPY = {
  heading: "Let's Decorate Our Tree",
  description:
    'Pick an ornament below and tap anywhere on the tree—or drag it straight onto a branch. When it feels just right, crown it with the glowing star.',
  starUnlockedMessage:
    'Well, look at that. You made it beautiful. Just like you make so many of my ordinary days beautiful. ♡',
  heartPlacedMessage:
    'Right where my heart belongs—somewhere warm, close to yours, and glowing a little brighter just because you put it there. ♡',
  minDecorationsForHint: 4,
};

export type OrnamentKind =
  | 'bauble-gold'
  | 'bauble-pink'
  | 'bauble-burgundy'
  | 'heart'
  | 'star'
  | 'ribbon'
  | 'bell'
  | 'lights'
  | 'tiny-star'
  | 'snowflake';

export interface OrnamentOption {
  kind: OrnamentKind;
  label: string;
  swatch: string;
}

export const ORNAMENT_OPTIONS: OrnamentOption[] = [
  { kind: 'bauble-gold', label: 'Gold bauble', swatch: '#E6C98B' },
  { kind: 'bauble-pink', label: 'Pink bauble', swatch: '#E8B4BC' },
  { kind: 'bauble-burgundy', label: 'Red ornament', swatch: '#963B4A' },
  { kind: 'heart', label: 'Heart', swatch: '#D88292' },
  { kind: 'star', label: 'Star', swatch: '#F2CC82' },
  { kind: 'ribbon', label: 'Ribbon', swatch: '#B04A5A' },
  { kind: 'bell', label: 'Bell', swatch: '#DFB668' },
  { kind: 'lights', label: 'Fairy light', swatch: '#FFE3A3' },
  { kind: 'tiny-star', label: 'Tiny star', swatch: '#FAF0D7' },
  { kind: 'snowflake', label: 'Snowflake', swatch: '#D8E3EC' },
];

export interface GiftItem {
  id: number;
  title: string;
  message: string;
  mood: 'romantic' | 'playful' | 'heartfelt' | 'silly';
  boxColor: string;
  boxShade: string;
  ribbonColor: string;
  ribbonAccent: string;
  tagLabel: string;
  size: 'sm' | 'md' | 'lg';
}

export const TWELVE_GIFTS: GiftItem[] = [
  {
    id: 1,
    title: 'Gift No. 01',
    message:
      'A lifetime supply of hugs. Unfortunately, delivery is still pending because of the distance.',
    mood: 'romantic',
    boxColor: '#7B2D3A',
    boxShade: '#5A1E28',
    ribbonColor: '#E6C98B',
    ribbonAccent: '#F5E4BE',
    tagLabel: '01',
    size: 'lg',
  },
  {
    id: 2,
    title: 'Gift No. 02',
    message: 'One complimentary forehead kiss. Redeemable whenever we finally meet.',
    mood: 'romantic',
    boxColor: '#E8D8BE',
    boxShade: '#CEBA9B',
    ribbonColor: '#873241',
    ribbonAccent: '#A84858',
    tagLabel: '02',
    size: 'md',
  },
  {
    id: 3,
    title: 'Gift No. 03',
    message: 'An official certificate declaring you the prettiest distraction in my life.',
    mood: 'playful',
    boxColor: '#D89AA4',
    boxShade: '#BC7B86',
    ribbonColor: '#FAF5EB',
    ribbonAccent: '#E6C98B',
    tagLabel: '03',
    size: 'md',
  },
  {
    id: 4,
    title: 'Gift No. 04',
    message:
      "If I could wrap up one moment and keep it forever, it'd be one where you're laughing.",
    mood: 'heartfelt',
    boxColor: '#1E4337',
    boxShade: '#132C24',
    ribbonColor: '#E6C98B',
    ribbonAccent: '#F6E6C2',
    tagLabel: '04',
    size: 'lg',
  },
  {
    id: 5,
    title: 'Gift No. 05',
    message: "You're still my favourite person to annoy. Congratulations.",
    mood: 'silly',
    boxColor: '#C9A25B',
    boxShade: '#A48040',
    ribbonColor: '#6B2531',
    ribbonAccent: '#8F3947',
    tagLabel: '05',
    size: 'sm',
  },
  {
    id: 6,
    title: 'Gift No. 06',
    message: "A reminder that you don't need to do anything special to be special to me.",
    mood: 'heartfelt',
    boxColor: '#F3EBDC',
    boxShade: '#DBD0BA',
    ribbonColor: '#C69D55',
    ribbonAccent: '#E9CE99',
    tagLabel: '06',
    size: 'md',
  },
  {
    id: 7,
    title: 'Gift No. 07',
    message: "One million virtual kisses. Please don't spend them all at once.",
    mood: 'playful',
    boxColor: '#8A3443',
    boxShade: '#67222F',
    ribbonColor: '#F0C6CD',
    ribbonAccent: '#FAF0F2',
    tagLabel: '07',
    size: 'sm',
  },
  {
    id: 8,
    title: 'Gift No. 08',
    message: "If I could choose one place to be right now, I'd choose wherever you are.",
    mood: 'romantic',
    boxColor: '#2B4854',
    boxShade: '#1C313A',
    ribbonColor: '#D9E1E8',
    ribbonAccent: '#F5E4BE',
    tagLabel: '08',
    size: 'lg',
  },
  {
    id: 9,
    title: 'Gift No. 09',
    message: 'You make even the most ordinary conversations worth remembering.',
    mood: 'heartfelt',
    boxColor: '#E2B7BE',
    boxShade: '#C8959E',
    ribbonColor: '#7B2D3A',
    ribbonAccent: '#9F4251',
    tagLabel: '09',
    size: 'md',
  },
  {
    id: 10,
    title: 'Gift No. 10',
    message: "Here's to more random conversations, silly arguments and countless memories.",
    mood: 'silly',
    boxColor: '#244A3D',
    boxShade: '#173329',
    ribbonColor: '#E8B4BC',
    ribbonAccent: '#F7DCDF',
    tagLabel: '10',
    size: 'md',
  },
  {
    id: 11,
    title: 'Gift No. 11',
    message: 'I hope the coming year gives you a thousand reasons to smile.',
    mood: 'heartfelt',
    boxColor: '#B89452',
    boxShade: '#917138',
    ribbonColor: '#FAF5EB',
    ribbonAccent: '#F0E1C2',
    tagLabel: '11',
    size: 'sm',
  },
  {
    id: 12,
    title: 'Gift No. 12',
    message:
      "My favourite gift this year wasn't something I received. It was getting to have you in my life.",
    mood: 'romantic',
    boxColor: '#69222E',
    boxShade: '#4B161F',
    ribbonColor: '#EED39B',
    ribbonAccent: '#FFF0CE',
    tagLabel: '12',
    size: 'lg',
  },
];

/**
 * Secret bonus surprise gift unlocked automatically after opening all 12 presents.
 */
export const SECRET_GIFT: GiftItem = {
  id: 13,
  title: 'Secret Gift',
  message:
    "You unwrapped every single one—so here's the quiet truth behind all twelve: I'd choose you in every winter, every quiet evening, and every new year ahead. ♡",
  mood: 'romantic',
  boxColor: '#4A2B41',
  boxShade: '#301A2A',
  ribbonColor: '#F4D594',
  ribbonAccent: '#FFF5DA',
  tagLabel: '♡',
  size: 'lg',
};

export interface HiddenNote {
  id: string;
  label: string;
  locationClue: string;
  title: string;
  message: string;
  /** Percentage position inside the cozy room scene */
  xPercent: number;
  yPercent: number;
  kind: 'stocking' | 'envelope' | 'ornament' | 'box' | 'folded-note';
}

export const HIDDEN_NOTES: HiddenNote[] = [
  {
    id: 'note-stocking',
    label: 'Knit stocking',
    locationClue: 'Hanging near the left side of the warm hearth.',
    title: 'Tucked Inside the Stocking',
    message:
      'Just checking in: have you smiled today yet? If not, please count this tiny note as my first attempt.',
    xPercent: 10,
    yPercent: 34,
    kind: 'stocking',
  },
  {
    id: 'note-envelope',
    label: 'Window envelope',
    locationClue: 'Resting on the snowy ledge of the tall window.',
    title: 'A Note by the Snowy Window',
    message:
      'Every time the weather turns cold and quiet, my mind wanders straight to warm blankets, soft music, and wishing you were right here beside me.',
    xPercent: 86,
    yPercent: 25,
    kind: 'envelope',
  },
  {
    id: 'note-ornament',
    label: 'Glowing ornament',
    locationClue: 'Hanging quietly near the outer right bough of the tree.',
    title: 'Inside the Glowing Ornament',
    message:
      'Fun fact: even the brightest fairy lights in this room have nothing on the way your voice softens a long day.',
    xPercent: 72,
    yPercent: 52,
    kind: 'ornament',
  },
  {
    id: 'note-box',
    label: 'Little keepsake box',
    locationClue: 'Sitting patiently on the wooden side table.',
    title: 'The Tiny Side-Table Box',
    message:
      'Keep this little promise somewhere safe: no matter how busy life gets, you will always have my patience, my time, and my whole heart.',
    xPercent: 89,
    yPercent: 76,
    kind: 'box',
  },
  {
    id: 'note-folded',
    label: 'Folded note',
    locationClue: 'Tucked gently beneath the evergreen tree skirt.',
    title: 'Tucked Beneath the Tree',
    message:
      "You didn't have to look this closely—yet here you are, finding every little corner I left for you. That's one of the million things I adore about you.",
    xPercent: 27,
    yPercent: 87,
    kind: 'folded-note',
  },
];

export interface SnowmanChoice {
  id: string;
  label: string;
  color: string;
}

export const SNOWMAN_OPTIONS = {
  hats: [
    { id: 'top-hat', label: 'Velvet top hat', color: '#242024' },
    { id: 'beanie', label: 'Burgundy beanie', color: '#873241' },
    { id: 'beret', label: 'Blush beret', color: '#D89AA4' },
    { id: 'earmuffs', label: 'Gold earmuffs', color: '#D4AF6A' },
  ] as SnowmanChoice[],
  scarves: [
    { id: 'burgundy', label: 'Burgundy knit', color: '#873241' },
    { id: 'champagne', label: 'Champagne gold', color: '#D4AF6A' },
    { id: 'blush', label: 'Blush pink', color: '#E8B4BC' },
    { id: 'evergreen', label: 'Deep evergreen', color: '#1F4B3C' },
  ] as SnowmanChoice[],
  eyes: [
    { id: 'coal', label: 'Classic coal', color: '#1E1D1C' },
    { id: 'happy', label: 'Smiling arcs', color: '#2A2524' },
    { id: 'sparkle', label: 'Starry bright', color: '#2E2630' },
  ] as SnowmanChoice[],
  noses: [
    { id: 'carrot', label: 'Cozy carrot', color: '#DF7F41' },
    { id: 'button', label: 'Gold button', color: '#D4AF6A' },
    { id: 'acorn', label: 'Little acorn', color: '#8B5E3C' },
  ] as SnowmanChoice[],
  buttons: [
    { id: 'coal', label: 'Coal trio', color: '#1E1D1C' },
    { id: 'gold', label: 'Brass gold', color: '#D4AF6A' },
    { id: 'hearts', label: 'Blush hearts', color: '#D47F8E' },
  ] as SnowmanChoice[],
  accessories: [
    { id: 'mittens', label: 'Warm mittens', color: '#873241' },
    { id: 'cocoa', label: 'Hot cocoa mug', color: '#E6C98B' },
    { id: 'lantern', label: 'Tiny lantern', color: '#F2B866' },
    { id: 'bow', label: 'Satin bow', color: '#E8B4BC' },
  ] as SnowmanChoice[],
};

export const SNOWMAN_QUOTE =
  "Hello, Arushi! I've been assigned one very important job: reminding you that you're ridiculously adorable.";

export const SNOWMAN_NOSE_BOOP_MESSAGES = [
  'Boop! Hey, that tickles—still think you are the cutest human here. ♡',
  'Careful, my carrot nose is delicate! Just like my crush on your laugh.',
  'Second boop? Officially declaring you the winner of my heart this winter.',
  'Okay okay, I promise to stay warm out here if you keep smiling in there.',
];

export const SNOW_GLOBE_COPY = {
  heading: 'A Little Snow Globe',
  lines: [
    "If I could build a little world for us, it'd be somewhere warm, peaceful, and filled with all the little things that make us happy.",
    'I hope someday we get to create memories like these together.',
  ],
  windowSecretTitle: 'Through the Glowing Window',
  windowSecretMessage:
    "Inside that warm amber glow, there's two mugs of hot cocoa waiting on the table, soft music playing, and a quiet evening meant just for the two of us. ♡",
};

export interface HiddenStarWish {
  id: string;
  label: string;
  wish: string;
  xPercent: number;
  yPercent: number;
  size: number;
}

export const HIDDEN_STARS_COPY = {
  heading: 'Five Little Wishes in the Sky',
  description:
    'Tucked across the quiet winter sky are five faint stars. Tap each one to uncover a wish for the year ahead.',
  allFoundMessage:
    "If I could make one wish for the coming year, it'd be to make it another beautiful one with you. ♡",
};

export const HIDDEN_STARS: HiddenStarWish[] = [
  {
    id: 'star-1',
    label: 'Northern Star',
    wish: 'May every quiet morning bring you peace and something small to smile about.',
    xPercent: 16,
    yPercent: 28,
    size: 22,
  },
  {
    id: 'star-2',
    label: 'Amber Star',
    wish: 'May we collect a hundred unhurried conversations that stretch long past midnight.',
    xPercent: 34,
    yPercent: 62,
    size: 19,
  },
  {
    id: 'star-3',
    label: 'Silver Star',
    wish: 'May your dreams feel closer this year, and may I always be cheering the loudest for you.',
    xPercent: 52,
    yPercent: 22,
    size: 24,
  },
  {
    id: 'star-4',
    label: 'Blush Star',
    wish: 'May our laughter always find a way to turn even the dullest days into favourite memories.',
    xPercent: 71,
    yPercent: 54,
    size: 20,
  },
  {
    id: 'star-5',
    label: 'Evening Star',
    wish: 'May we finally share the same warm evening, side by side, watching the lights glow.',
    xPercent: 85,
    yPercent: 30,
    size: 22,
  },
];

export const NEW_YEAR_TRANSITION_COPY = {
  heading: 'And just like that, another year...',
  lines: [
    'Another year of memories.',
    'Another year of little moments.',
    'Another year of learning, laughing and growing.',
    'And another year that I get to begin with you.',
  ],
};

export const REFLECTION_COPY = {
  heading: 'Before We Step Into Another Year...',
  paragraphs: [
    'Another year. So many days, conversations, little moments and memories.',
    "I don't think I could ever properly count all the little things that made this year special.",
    "Some moments were happy, some were difficult, and not every day was perfect. But through it all, I'm grateful for the memories we've made and for having you as such a special part of my life.",
    'And now, somehow, another year is waiting for us.',
  ],
};

export const LETTER_CONTENT = {
  title: 'A Letter for the Year Ahead',
  salutation: 'My sweetest Arushi,',
  paragraphs: [
    "As another year comes to an end, there's something I've been thinking about.",
    "I'm genuinely so happy that I get to step into another year with you.",
    "There's something incredibly special about knowing that when the calendar changes, you're still going to be someone I get to share my days with. Someone I can talk to, laugh with, annoy, make memories with and look forward to hearing from.",
    "I don't know everything the coming year has waiting for us. There'll probably be countless ordinary days, unexpected surprises, silly moments and maybe a few difficult ones too.",
    'But I hope we get to experience plenty of beautiful things together.',
    'I hope we laugh a little more, make more memories, have more conversations that go on for hours and find even more reasons to smile.',
    'And more than anything, I hope you always know how special you are to me.',
    'Thank you for being part of my year, love.',
    "Here's to another year of us, and to all the little memories we haven't made yet.",
    'Happy New Year in advance, my favourite girl.',
  ],
  closing: 'I love you, Arushi. ❤️',
};

export const COUNTDOWN_COPY = {
  heading: 'Counting Down to Another Year',
  lines: [
    'Something beautiful about a new year is getting another chance to make memories.',
    "And I am so, so happy that you're the person I get to make them with.",
  ],
  newYearReachedLine: 'Happy New Year, my love. Here is to our very next chapter together. ♡',
};

export const FINAL_SURPRISE_COPY = {
  unlockButton: 'One last little surprise... ♡',
  heading: 'One more year. With you.',
  paragraphs: [
    "My favourite part of this year wasn't a particular day or a particular moment. It's knowing that I get to welcome another one with you.",
    "Here's to all the things we haven't experienced yet, all the memories we haven't made, and all the ordinary days that will become special simply because they're ours.",
  ],
  wish: 'Happy New Year, my love. ❤️',
  signoff: 'With all my love, always.',
};

export const SLEIGH_GAME_COPY = {
  targetGifts: 12,
  launchLabel: 'Play Sleigh Game',
  heading: 'Catch the Falling Gifts',
  subtitle: 'Guide the sleigh across the starry winter sky and gather all twelve wrapped presents.',
  instructionsDesktop: 'Move with your mouse, arrow keys, or WASD.',
  instructionsMobile: 'Drag your finger anywhere on the sky to glide the sleigh.',
  catchNotes: [
    'Got one! ♡',
    'For you, Arushi',
    'Warm & bright',
    'One more hug!',
    'Shiny catch ✦',
    'Almost there!',
    'So cosy ♡',
    'Sweet surprise',
  ],
  victoryKicker: 'All 12 Gifts Collected',
  victoryHeading: 'You caught every single one! ♡',
  victoryMessage:
    "Even with a whole sleigh overflowing with gifts, my favourite present will always be getting to share another year with you, Arushi. Wishing you a year filled with warmth, laughter, and magic.",
  victorySignoff: 'Happy New Year, my love. ❤️',
  enterButton: 'Come on in, love ♡',
  replayButton: 'Fly Again',
};
