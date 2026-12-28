import { PLAY_URL, normalizeHref } from './links';

/** RanEddie Games Studio: the built-in catalogue (media in /public/games/<slug>/). Edited in Studio → Games. */
export type GameShot = { src: string; alt: string; portrait?: boolean };
export type Game = {
  slug: string;
  name: string;
  status: 'released' | 'coming-soon';
  /** Accent colour used for the glow, buttons and tags. */
  accent: string;
  tagline: string;
  summary: string;
  genre: string;
  tags: string[];
  platform: string;
  version?: string;
  /** Wide 16:9 key art and tall 3:4 box art. */
  hero: string;
  cap: string;
  video?: { src: string; poster: string; label: string };
  shots: GameShot[];
  about: string[];
  features: { title: string; text: string }[];
  facts: { label: string; value: string }[];
  /** Store button. Leave out when there is no public store page yet. */
  store?: { label: string; href: string };
  /** Shown instead of a store button. */
  storeNote?: string;
  mediaNote?: string;
  warning?: string;
};

const m = (slug: string, file: string) => `/games/${slug}/${file}`;

export const DEFAULT_GAMES: Game[] = [
  {
    slug: 'snake-brawl',
    name: 'Snake Brawl',
    status: 'released',
    accent: '#ffcf2e',
    tagline: 'Slither. Shoot. Survive.',
    summary:
      'Classic Snake meets arena combat. Grow, shoot, charge your Ultra and be the last snake alive while the poison closes in.',
    genre: 'Arena action',
    tags: ['Action', 'Arena', 'Casual', 'Snake', 'Local co-op', 'Free to download'],
    platform: 'Android',
    version: '3.21',
    hero: m('snake-brawl', 'hero.jpg'),
    cap: m('snake-brawl', 'cap.jpg'),
    video: { src: m('snake-brawl', 'trailer.mp4'), poster: m('snake-brawl', 'hero.jpg'), label: 'Gameplay trailer' },
    shots: [
      { src: m('snake-brawl', 'candy.jpg'), alt: 'A rainbow snake fighting on the Candy Kingdom map' },
      { src: m('snake-brawl', 'lava.jpg'), alt: 'Magma scoring a knockout on the Lava Canyon map' },
      { src: m('snake-brawl', 'jungle.jpg'), alt: 'A triple knockout on the Jungle Ruins map' },
      { src: m('snake-brawl', 'neon.jpg'), alt: 'A neon snake on the Neon Nights map' },
      { src: m('snake-brawl', 'goal.jpg'), alt: 'Scoring a goal in Snake Ball on the Frost Peak map' },
      { src: m('snake-brawl', 'menu.jpg'), alt: 'The Snake Brawl main menu' },
    ],
    about: [
      'Snake Brawl takes the game everyone knows and drops it into an arena. Collect orbs to grow, grab power cubes, hide in the bushes and fight nine other snakes until only one is left.',
      'Every snake has its own attack and its own Ultra. Rain meteors with Nova, melt the ground with Magma or steal life with Reaper, then unlock skins and climb the Snake Pass.',
    ],
    features: [
      { title: '16 snakes', text: 'Each one with a different attack, Ultra and upgrade path.' },
      { title: '7 maps', text: 'From Sunny Island to Lava Canyon, Candy Kingdom and Neon Nights.' },
      { title: 'More than survival', text: 'Survival, Endless, Duo Survival, Snake Ball and Egg Heist.' },
      { title: 'Play with a friend', text: 'Connect two Android phones on the same Wi-Fi network.' },
    ],
    facts: [
      { label: 'Players', value: '1, or 2 on the same Wi-Fi' },
      { label: 'In-app purchases', value: 'Optional' },
    ],
    store: { label: 'Get it on Google Play', href: PLAY_URL },
    mediaNote: 'All footage is real gameplay.',
  },
  {
    slug: 'lockring',
    name: 'LOCKRING',
    status: 'released',
    accent: '#d9fb9b',
    tagline: 'One tap. Zero clutter.',
    summary:
      'A minimalist ring-timing arcade game. Tap when the orbiting dot enters the gate. Every lock flips the direction, narrows the gate and speeds things up.',
    genre: 'One-tap arcade',
    tags: ['Arcade', 'Minimalist', 'Timing', 'One-tap', 'Daily challenge', 'Single-player'],
    platform: 'Android',
    version: '1.4.2',
    hero: m('lockring', 'hero.jpg'),
    cap: m('lockring', 'cap.jpg'),
    video: { src: m('lockring', 'trailer.mp4'), poster: m('lockring', 'hero.jpg'), label: 'Trailer' },
    shots: [
      { src: m('lockring', 'overdrive.jpg'), alt: 'Overdrive active with a score of 28', portrait: true },
      { src: m('lockring', 'space.jpg'), alt: 'Double Gates phase on the space background', portrait: true },
      { src: m('lockring', 'levels.jpg'), alt: 'Level 5 cleared', portrait: true },
      { src: m('lockring', 'home.jpg'), alt: 'LOCKRING home screen with missions', portrait: true },
    ],
    about: [
      'One ring, one dot, one gate. It takes a second to understand and a very long time to put down.',
      'Hit three dead-centre PERFECTs in a row to trigger OVERDRIVE for double score and double Shards. As you go deeper the ring changes: Drift moves the gate, Double Gates splits it and Surge pushes the speed.',
    ],
    features: [
      { title: 'Three modes', text: 'Endless, hand-tuned Levels and a Daily Challenge with the same sequence for everyone.' },
      { title: 'OVERDRIVE', text: 'Three PERFECTs in a row doubles your score and your Shards.' },
      { title: 'Make it yours', text: 'Unlock dot skins, backgrounds, themes and ring tracks.' },
      { title: 'Micro-missions', text: 'Three small goals are always waiting for your next run.' },
    ],
    facts: [{ label: 'Players', value: 'Single-player' }],
    storeNote: 'Store link coming to this page',
    mediaNote: 'Trailer made from real game screens.',
  },
  {
    slug: 'bidibe',
    name: 'BIDIBE: Chapter 1',
    status: 'released',
    accent: '#ffb52e',
    tagline: 'One night. Fix the lights. Don’t let him hear you.',
    summary:
      'A first-person horror game set in an abandoned amusement park. You used to work here. Tonight you are back to repair the lights, and Mr. Ticket still has not gone home.',
    genre: 'First-person horror',
    tags: ['Horror', 'First-person', 'Story-rich', 'Puzzles', 'Stealth', 'Single-player'],
    platform: 'Windows 10 / 11',
    version: '1.2.0',
    hero: m('bidibe', 'hero.jpg'),
    cap: m('bidibe', 'cap.jpg'),
    video: { src: m('bidibe', 'trailer.mp4'), poster: m('bidibe', 'hero.jpg'), label: 'Teaser' },
    shots: [
      { src: m('bidibe', 'hero.jpg'), alt: 'Mr. Ticket waving under the BIDIBE sign in the park lobby' },
      { src: m('bidibe', 'face.jpg'), alt: 'Mr. Ticket up close, smiling with a mouth full of teeth' },
      { src: m('bidibe', 'tunnel.jpg'), alt: 'Mr. Ticket standing in a flooded service tunnel' },
      { src: m('bidibe', 'party.jpg'), alt: 'The abandoned party room with torn striped tablecloths' },
      { src: m('bidibe', 'arcade.jpg'), alt: 'Rows of old arcade machines under purple light' },
      { src: m('bidibe', 'tanks.jpg'), alt: 'Glowing green tanks in a corridor under the park' },
    ],
    about: [
      'Bidibe was the happiest park in town until the night of the fire. Years later its owner, Walter, calls you with a simple job: one night, some lights, some wires, very good money.',
      'Armed with a flashlight and a handful of batteries, you restore power wing by wing: the lobby, the arcade, the party room, the ghost train and the tunnels nobody talks about. Listen carefully. If you can hear him, he can probably hear you.',
    ],
    features: [
      { title: '27 missions', text: 'Repair, search, sneak and run your way through the whole park.' },
      { title: 'The Ticketer', text: 'An old ticket machine that shows you the way and shoots tickets Mr. Ticket has to stop for.' },
      { title: 'Mr. Ticket', text: 'The park mascot never stopped working. Hide, hold your breath and pick your moment.' },
      { title: 'Hands-on puzzles', text: 'Fuses, valves, breakers and safes, usually with someone behind you.' },
      { title: 'A voiced story', text: 'Phone calls, tapes and memories slowly explain what happened here.' },
    ],
    facts: [
      { label: 'System', value: 'Windows 10 or 11, 64-bit' },
      { label: 'Download size', value: 'About 830 MB' },
      { label: 'Players', value: 'Single-player' },
    ],
    storeNote: 'Public download link coming to this page',
    mediaNote: 'Images and teaser are rendered from the game’s own 3D scenes and characters, with sound from the game.',
    warning: 'Horror game: contains jump scares, blood and disturbing scenes. Not suitable for young children.',
  },
  {
    slug: 'floppy',
    name: 'Floppy: Save the World',
    status: 'coming-soon',
    accent: '#3aa0ff',
    tagline: 'Small jelly. Big trouble.',
    summary: 'A 3D action-adventure for Windows PC. Floppy, a small blue jelly hero, fights the monsters that poured out of a tear in the sky and rescues the villagers of Bloomhollow.',
    genre: 'Action-adventure',
    tags: ['Action', 'Adventure', '3D', 'Base building', 'Single-player'],
    platform: 'Windows',
    hero: m('floppy', 'hero.jpg'),
    cap: m('floppy', 'cap.jpg'),
    shots: [
      { src: m('floppy', 'menu.jpg'), alt: 'The Floppy title menu' },
      { src: m('floppy', 'combat.jpg'), alt: 'Floppy fighting with a sword and spells' },
      { src: m('floppy', 'warden.jpg'), alt: 'The fight against the Portal Warden' },
      { src: m('floppy', 'matron.jpg'), alt: 'The Hive Matron boss' },
      { src: m('floppy', 'camp.jpg'), alt: 'The camp on Lookout Hill' },
      { src: m('floppy', 'forest.jpg'), alt: 'Combat on the forest road' },
      { src: m('floppy', 'sky.jpg'), alt: 'The Ancient Ruins' },
    ],
    about: [
      'The sky tore open, monsters came through and the villagers of Bloomhollow were taken. Floppy is small, blue and made of jelly, and he is the one who has to fix it.',
      'Fight with a sword, six ranged weapons and four elemental spells, build a camp on Lookout Hill and work your way to the Portal Warden.',
    ],
    features: [
      { title: 'Action combat', text: 'Sword combos, ranged weapons, spells and a dodge roll.' },
      { title: 'Three bosses', text: 'Grumbleback, the Hive Matron and the Portal Warden.' },
      { title: 'Build your camp', text: 'Gather materials, raise walls and towers, and hold off raids.' },
      { title: 'Our own engine', text: 'A custom C++ engine written for this game.' },
    ],
    facts: [
      { label: 'Players', value: '1' },
      { label: 'Chapter 1', value: '16 main missions' },
    ],
    mediaNote: 'All screenshots are from the game itself, still in development.',
  },
  {
    slug: 'stick-man-life',
    name: 'Stick Man Life',
    status: 'coming-soon',
    accent: '#4f9dff',
    tagline: 'Draw a life. Then live it.',
    summary: 'A life sim on a page of a school notebook. Start as a simple doodle, then find a job, a home, a dog and maybe a colour or two.',
    genre: 'Life simulation',
    tags: ['Life sim', 'Hand-drawn', 'Funny', 'Casual'],
    platform: 'To be announced',
    hero: m('stick-man-life', 'hero.jpg'),
    cap: m('stick-man-life', 'cap.jpg'),
    shots: [{ src: m('stick-man-life', 'hero.jpg'), alt: 'Stick Man Life concept art' }],
    about: ['Everybody starts as a few lines. In Stick Man Life every choice adds something to the page: work, friends, bad ideas and very small furniture.'],
    features: [
      { title: 'A world on paper', text: 'Everything is drawn in pen and crayon.' },
      { title: 'Your own story', text: 'Careers, homes and pets, one page at a time.' },
    ],
    facts: [],
  },
  {
    slug: 'backzone',
    name: 'Backzone',
    status: 'coming-soon',
    accent: '#ff9b45',
    tagline: 'Every building has a back door.',
    summary: 'Behind the walls of an ordinary city there is a second one that nobody built. Map it, light it, and find the way out before it moves.',
    genre: 'Exploration thriller',
    tags: ['Atmospheric', 'Exploration', 'Mystery', 'Survival'],
    platform: 'To be announced',
    hero: m('backzone', 'hero.jpg'),
    cap: m('backzone', 'cap.jpg'),
    shots: [{ src: m('backzone', 'hero.jpg'), alt: 'Backzone concept art' }],
    about: ['You opened the wrong door on the way home. Now the corridors go on too long, the lights hum in patterns and someone has painted arrows that do not agree with each other.'],
    features: [
      { title: 'A place that shifts', text: 'The route you came by may not be there on the way back.' },
      { title: 'Light is everything', text: 'Bring power back to a section to make it safe.' },
    ],
    facts: [],
  },
  {
    slug: 'moonpost',
    name: 'Moonpost',
    status: 'coming-soon',
    accent: '#ff7ab8',
    tagline: 'Neither rain nor zero gravity.',
    summary: 'Run the smallest post office in the galaxy. Fly parcels between tiny planets, swing around their gravity and try not to lose the fragile ones.',
    genre: 'Cosy space delivery',
    tags: ['Cosy', 'Space', 'Physics', 'Family friendly'],
    platform: 'To be announced',
    hero: m('moonpost', 'hero.jpg'),
    cap: m('moonpost', 'cap.jpg'),
    shots: [{ src: m('moonpost', 'hero.jpg'), alt: 'Moonpost concept art' }],
    about: ['Every planet is about the size of a garden, and every neighbour is waiting for a package. You have a small rocket, a sack of mail and a lot of sky.'],
    features: [
      { title: 'Tiny planets', text: 'Each with its own gravity, weather and neighbours.' },
      { title: 'Slingshot flying', text: 'Use gravity to save fuel and land with style.' },
    ],
    facts: [],
  },
  {
    slug: 'stormwick',
    name: 'Stormwick',
    status: 'coming-soon',
    accent: '#6cc6ff',
    tagline: 'Keep the light on. It keeps them away.',
    summary: 'You are the last lighthouse keeper at the edge of a sea that is not empty. Guide the boats home and never let the lamp go out.',
    genre: 'Lighthouse survival',
    tags: ['Survival', 'Strategy', 'Atmospheric', 'Sea monsters'],
    platform: 'To be announced',
    hero: m('stormwick', 'hero.jpg'),
    cap: m('stormwick', 'cap.jpg'),
    shots: [{ src: m('stormwick', 'hero.jpg'), alt: 'Stormwick concept art' }],
    about: ['By day you repair, gather oil and talk to sailors. By night you have one beam of light and two things to point it at: the boats, and whatever is following them.'],
    features: [
      { title: 'One beam', text: 'Lead the boats in or hold the creatures back. Not both.' },
      { title: 'A growing storm', text: 'Every night is longer than the last.' },
    ],
    facts: [],
  },
];

export const GAMES_DEVELOPER = 'RanEddie Games Studio';

const EMPTY: Game = { slug: '', name: '', status: 'coming-soon', accent: '#52aaff', tagline: '', summary: '', genre: '', tags: [], platform: '', hero: '', cap: '', shots: [], about: [], features: [], facts: [] };
export const newGame = (n: number): Game => ({ ...EMPTY, slug: `new-game-${n}`, name: 'New game', platform: 'To be announced' });

/**
 * Content saved in Studio while BIDIBE 1.1.1 was out keeps that version's facts. Bring those up to 1.2.0,
 * replacing only values nobody has edited since.
 */
function updateBidibe(g: Partial<Game>): Partial<Game> {
  if (g.slug !== 'bidibe' || g.version !== '1.1.1') return g;
  const now = DEFAULT_GAMES.find((x) => x.slug === 'bidibe')!;
  const newFeatures = now.features.filter((f) => f.title === '27 missions' || f.title === 'The Ticketer');
  const saved = Array.isArray(g.features) ? g.features : [];
  return {
    ...g,
    version: now.version,
    features: saved.flatMap((f) => (f?.title === '30 missions' ? newFeatures : [f])),
    facts: Array.isArray(g.facts) ? g.facts.map((f) => (f?.value === 'About 750 MB' ? { ...f, value: 'About 830 MB' } : f)) : g.facts,
  };
}

/** Fills anything missing in a saved game, so older saves keep working. */
export function withGameDefaults(saved: Partial<Game>): Game {
  const g = updateBidibe(saved);
  const list = <T>(v: T[] | undefined) => (Array.isArray(v) ? v : []);
  const text = (v: string[] | undefined) => list(v).map((x) => String(x).trim()).filter(Boolean);
  const href = normalizeHref(g.store?.href);
  return {
    ...EMPTY,
    ...g,
    accent: /^#[0-9a-f]{6}$/i.test(g.accent ?? '') ? g.accent! : EMPTY.accent,
    tags: text(g.tags),
    about: text(g.about),
    shots: list(g.shots).filter((s) => s?.src),
    features: list(g.features).filter((f) => f?.title || f?.text),
    facts: list(g.facts).filter((f) => f?.label || f?.value),
    store: href ? { label: g.store?.label || 'Download', href } : undefined,
    video: g.video?.src ? { ...g.video, poster: g.video.poster || g.hero || '' } : undefined,
  };
}
