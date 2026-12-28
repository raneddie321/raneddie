/**
 * Search-engine copy for products and games, by slug: the page title and description people see in Google.
 * It only affects search results and share cards. Anything without an entry falls back to its own name,
 * tagline and summary, so products and games added in RanEddie Studio work without touching this file.
 */
export type SeoCopy = { title: string; description?: string };

export const PRODUCT_SEO: Record<string, SeoCopy> = {
  fizz: { title: 'Fizz: AI Assistant and AI App Builder', description: 'Fizz is an AI assistant for questions, writing and research. Fizz DEV builds websites, apps and games with you, right in your browser.' },
  'snake-brawl': { title: 'Snake Brawl: Snake Battle Game for Android', description: 'Snake Brawl is a snake battle game for Android. Grow, shoot, charge your Ultra and be the last snake alive while the poison closes in.' },
  pandband: { title: 'PandBand: T-Shirts, Hoodies and Everyday Clothing' },
  floppy: { title: 'Floppy: Save the World, 3D Adventure for PC', description: 'Floppy: Save the World is a 3D action-adventure in development for Windows PC. Play a small blue jelly hero and rescue the villagers of Bloomhollow.' },
  'raneddie-games': { title: 'RanEddie Games Studio: Our Android and PC Games', description: 'The studio behind the horror game BIDIBE, the snake battle game Snake Brawl, the arcade game LOCKRING and the upcoming Floppy: Save the World.' },
  edittime: { title: 'EditTime: AI Video Editor (Coming Soon)' },
  sambot: { title: 'Sam Bot: AI Bot in Development' },
  'bluebear-media': { title: 'BlueBear Media: Film, TV, Music and Parks' },
  lu: { title: 'Lu: Phone, Tablet, Watch and Home Devices' },
  'raneddie-part': { title: 'RanEddie Part: Repairs, Parts and Accessories' },
  skypear: { title: 'SkyPear: Pizza, Wraps and Fast Food' },
  workit: { title: 'workIT: Documents, Sheets and Presentations' },
  gimbly: { title: 'Gimbly: Pocket Flying Camera with AI' },
  cloudly: { title: 'Cloudly: Cloud Storage, Backup and Hosting' },
  'raneddie-invest': { title: 'RanEddie Invest: Stocks and ETFs App' },
  remail: { title: 'rEmail: Email with Spam Protection and AI' },
  baseline: { title: 'baseline: Postgres Backend for Developers' },
  'protector-y': { title: 'Protector Y: Antivirus, VPN and Passwords' },
};

export const GAME_SEO: Record<string, SeoCopy> = {
  bidibe: {
    title: 'BIDIBE: Chapter 1 – Amusement Park Horror Game for PC',
    description: 'BIDIBE is a first-person horror game for Windows PC. Repair the lights of an abandoned amusement park and stay away from its mascot, Mr. Ticket.',
  },
  'snake-brawl': { title: 'Snake Brawl Trailer, Snakes, Maps and Modes', description: 'Watch the Snake Brawl trailer and see its 16 snakes, 7 maps and 5 modes. An arena snake game for Android with two-player matches over Wi-Fi.' },
  lockring: { title: 'LOCKRING: One-Tap Arcade Game for Android', description: 'LOCKRING is a minimalist one-tap timing game for Android. Hit the gate, trigger OVERDRIVE and play Endless, Levels or the Daily Challenge.' },
  floppy: { title: 'Floppy: Save the World – Screenshots and Features', description: 'See screenshots, bosses and features of Floppy: Save the World, a 3D action-adventure for Windows PC in development on our own engine.' },
  'stick-man-life': { title: 'Stick Man Life: Hand-Drawn Life Sim Game' },
  backzone: { title: 'Backzone: Exploration Thriller Game' },
  moonpost: { title: 'Moonpost: Cosy Space Delivery Game' },
  stormwick: { title: 'Stormwick: Lighthouse Survival Game' },
};

export type Faq = { q: string; a: string };

/** Questions shown at the bottom of a game's page. */
export const GAME_FAQ: Record<string, Faq[]> = {
  bidibe: [
    { q: 'What is BIDIBE?', a: 'BIDIBE: Chapter 1 is a first-person horror game by RanEddie Games Studio. You return to the abandoned amusement park where you used to work, and spend one night repairing its lights.' },
    { q: 'Who is Mr. Ticket?', a: 'Mr. Ticket is the mascot of the Bidibe park: a walking ticket with a top hat, a bow tie and far too many teeth. He still roams the park, and he can hear you.' },
    { q: 'What does the Ticketer do?', a: 'The Ticketer is an old ticket machine you pick up at the ticket desk. It sends out a golden ticket that shows you the way, and it shoots tickets that Mr. Ticket has to stop for. If you run out, pick up the ones he drops.' },
    { q: 'What can I play BIDIBE on?', a: 'BIDIBE runs on 64-bit Windows 10 and Windows 11. It is a single-player game.' },
    { q: 'How many missions does BIDIBE have?', a: 'Chapter 1 has 27 missions in version 1.2.0.' },
    { q: 'Is BIDIBE suitable for children?', a: 'It is not suitable for young children. The game contains jump scares, blood and disturbing scenes.' },
  ],
};

/** When each built-in trailer went online and how long it is. Google needs the date to list a video. */
export const TRAILERS: Record<string, { uploaded: string; seconds: number }> = {
  '/games/bidibe/trailer.mp4': { uploaded: '2026-12-25T14:52:06Z', seconds: 19 },
  '/games/lockring/trailer.mp4': { uploaded: '2026-12-25T14:52:06Z', seconds: 13 },
  '/games/snake-brawl/trailer.mp4': { uploaded: '2026-12-25T14:52:06Z', seconds: 25 },
};
