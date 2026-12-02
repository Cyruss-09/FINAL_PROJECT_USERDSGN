import type { Game } from '../types/game';

export const GAMES_CATALOG: Game[] = [
  {
    id: 'elden-ring',
    slug: 'elden-ring',
    title: 'ELDEN RING',
    tagline: 'Rise, Tarnished, and be guided by grace to brandish the power of the Elden Ring.',
    developer: 'FromSoftware, Inc.',
    publisher: 'Bandai Namco Entertainment',
    releaseDate: '2022-02-25',
    price: 2999.0,
    isFree: false,
    isTopGame: true,
    isSteamPopular: true,
    topRank: 1,
    isFeatured: true,
    rating: 4.9,
    reviewCount: 742100,
    activePlayers: '112.4K',
    genres: ['RPG', 'Action'],
    tags: ['Steam Hit', 'Souls-like', 'Open World', 'Dark Fantasy'],
    platforms: ['PC', 'Console'],
    ageRating: 'M (17+)',
    description:
      'A vast fantasy action RPG set in the Lands Between—unravel the mysteries of the Elden Ring and overcome colossal demigods.',
    longDescription: [
      'ELDEN RING features vast, seamless landscapes and shadowy, complex legacy dungeons connected without interruption. Traverse breathtaking vistas on foot or atop Torrent, your spectral steed.',
      'Craft your own combat identity with hundreds of weapons, sorceries, incantations, and Ashes of War, or summon co-op allies to vanquish legendary shardbearers.',
    ],
    features: [
      'Seamless open world packed with legacy dungeons and hidden bosses',
      'Deep character customization across weapons, armor, and magic',
      'Co-op summoning and asynchronous multiplayer messages & phantoms',
      'Winner of Game of the Year & Steam Top Seller',
    ],
    systemReqs: {
      minimum: {
        os: 'Windows 10',
        processor: 'Intel Core i5-8400 / AMD Ryzen 3 3300X',
        memory: '12 GB RAM',
        graphics: 'NVIDIA GTX 1060 3GB / AMD RX 580 4GB',
        storage: '60 GB available space',
      },
      recommended: {
        os: 'Windows 10/11',
        processor: 'Intel Core i7-8700K / AMD Ryzen 5 3600X',
        memory: '16 GB RAM',
        graphics: 'NVIDIA GTX 1070 8GB / AMD RX Vega 56 8GB',
        storage: '60 GB SSD',
      },
    },
    reviews: [
      {
        id: 'er-1',
        author: 'TarnishedPH',
        avatarColor: '#dc2626',
        rating: 5,
        hoursPlayed: 248,
        date: '2026-10-14',
        comment:
          'Masterpiece from start to finish. Every hidden valley rewards exploration.',
        verifiedPurchase: true,
      },
      {
        id: 'er-2',
        author: 'MaleniaBlade',
        avatarColor: '#b91c1c',
        rating: 5,
        hoursPlayed: 164,
        date: '2026-11-02',
        comment:
          'Challenging, unforgettable boss fights and unmatched art direction.',
        verifiedPurchase: true,
      },
    ],
    art: {
      scene: 'dark-citadel',
      primary: '#1f080b',
      secondary: '#450a14',
      accent: '#f59e0b',
      glow: '#ef4444',
    },
    miniGameMode: 'reactor-core',
    coverImage:
      'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1245620/header.jpg?t=1790290043',
    screenshots: [
      {
        title: 'Limgrave & Erdtree',
        caption: 'First step into the golden-lit Lands Between.',
        variant: 0,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1245620/ss_943bf6fe62352757d9070c1d33e50b92fe8539f1.600x338.jpg?t=1790290043',
      },
      {
        title: 'Stormveil Keep',
        caption: 'Infiltrate towering ramparts and ancient battlements.',
        variant: 1,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1245620/ss_dcdac9e4b26ac0ee5248bfd2967d764fd00cdb42.600x338.jpg?t=1790290043',
      },
      {
        title: 'Caelid Wilds',
        caption: 'Survive the scarlet rot beneath a crimson sky.',
        variant: 2,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1245620/ss_3c41384a24d86dddd58a8f61db77f9dc0bfda8b5.600x338.jpg?t=1790290043',
      },
    ],
  },
  {
    id: 'counter-strike-2',
    slug: 'counter-strike-2',
    title: 'Counter-Strike 2',
    tagline: 'The world’s premier free-to-play 5v5 tactical FPS on Steam.',
    developer: 'Valve',
    publisher: 'Valve',
    releaseDate: '2023-09-27',
    price: 0,
    isFree: true,
    isTopGame: true,
    isSteamPopular: true,
    topRank: 2,
    isFeatured: true,
    rating: 4.8,
    reviewCount: 8412000,
    activePlayers: '1.34M',
    genres: ['Action', 'Strategy'],
    tags: ['Free to Play', 'Steam #1', 'FPS', 'Competitive', 'Tactical'],
    platforms: ['PC'],
    ageRating: 'M (17+)',
    description:
      'Built on Source 2, Counter-Strike 2 delivers sub-tick responsive gunplay, volumetric smoke grenades, and global Premier matchmaking.',
    longDescription: [
      'For over two decades, Counter-Strike has offered an elite competitive experience shaped by millions of players around the globe. Counter-Strike 2 marks the largest technical leap in the franchise.',
      'Completely free to play on PC—jump into Premier, Competitive, Wingman, or Deathmatch with zero upfront purchase.',
    ],
    features: [
      '100% Free to Play with Premier & Competitive seasonal ratings',
      'Dynamic volumetric smoke grenades that react to gunfire & explosions',
      'Sub-tick server updates for pinpoint movement and shooting accuracy',
      'Overhauled classic maps including Mirage, Dust II, Inferno, and Nuke',
    ],
    systemReqs: {
      minimum: {
        os: 'Windows 10',
        processor: '4 hardware CPU threads - Intel Core i5 750 or higher',
        memory: '8 GB RAM',
        graphics: '1 GB+ DirectX 11 Shader Model 5.0 GPU',
        storage: '85 GB available space',
      },
      recommended: {
        os: 'Windows 11',
        processor: 'Intel Core i5-12400 / AMD Ryzen 5 5600',
        memory: '16 GB RAM',
        graphics: 'NVIDIA RTX 3060 / AMD RX 6600',
        storage: '85 GB NVMe SSD',
      },
    },
    reviews: [
      {
        id: 'cs-1',
        author: 'ManilaClutch',
        avatarColor: '#dc2626',
        rating: 5,
        hoursPlayed: 1420,
        date: '2026-11-20',
        comment:
          'Nothing beats the tension of a 1v3 clutch on Inferno. Best free FPS on Steam.',
        verifiedPurchase: false,
      },
    ],
    art: {
      scene: 'desert-ops',
      primary: '#261409',
      secondary: '#4a230b',
      accent: '#f97316',
      glow: '#ef4444',
    },
    miniGameMode: 'starfighter',
    coverImage:
      'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/730/162664aa5da85f418105350c5d67ca565f6c3713/header.jpg?t=1793054556',
    screenshots: [
      {
        title: 'Dust II Mid Control',
        caption: 'Classic AWP duels re-lit in Source 2.',
        variant: 0,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/730/9c8b8fd6ebb2c84a1c38541369e6c05db7f1fbe0/ss_9c8b8fd6ebb2c84a1c38541369e6c05db7f1fbe0.600x338.jpg?t=1793054556',
      },
      {
        title: 'Inferno Banana Execute',
        caption: 'Volumetric smokes clearing through utility flashes.',
        variant: 1,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/730/4ef95eed5fcd98c576bf13e024bc6c845b622132/ss_4ef95eed5fcd98c576bf13e024bc6c845b622132.600x338.jpg?t=1793054556',
      },
      {
        title: 'Premier Matchmaking',
        caption: 'Map veto and live global leaderboard rankings.',
        variant: 2,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/730/ss_13bb35638c0267759276f511ee97064773b37a51.600x338.jpg?t=1793054556',
      },
    ],
  },
  {
    id: 'cyberpunk-2077',
    slug: 'cyberpunk-2077',
    title: 'Cyberpunk 2077',
    tagline: 'An open-world action-adventure RPG set in the dark future of Night City.',
    developer: 'CD PROJEKT RED',
    publisher: 'CD PROJEKT RED',
    releaseDate: '2020-12-10',
    price: 2599.0,
    originalPrice: 2999.0,
    isFree: false,
    isTopGame: true,
    isSteamPopular: true,
    topRank: 3,
    isFeatured: true,
    rating: 4.8,
    reviewCount: 695400,
    activePlayers: '68.9K',
    genres: ['RPG', 'Sci-Fi', 'Action'],
    tags: ['Steam Hit', 'Cyberpunk', 'Open World', 'Story Rich'],
    platforms: ['PC', 'Console', 'Cloud Play'],
    ageRating: 'M (17+)',
    description:
      'Play as V, a cyber-enhanced mercenary outlaw wrapped up in a fight for survival across the neon-drenched districts of Night City.',
    longDescription: [
      'Become a cyberpunk—an urban mercenary equipped with cybernetic enhancements—and build your legend on the streets of Night City. Customize your cyberware, skill trees, and playstyle from stealth netrunner to heavy solo.',
      'Includes the massive Update 2.0 combat overhaul with vehicular combat, revamped police systems, and deep perk trees.',
    ],
    features: [
      'Dense, seamless futuristic metropolis with six distinct districts',
      'Deep netrunning, cyberware implants, and katana/firearm builds',
      'Branching quests shaped by choices and lifepaths',
      'Full ray-traced lighting & DLSS/FSR support',
    ],
    systemReqs: {
      minimum: {
        os: '64-bit Windows 10',
        processor: 'Core i7-6700 / Ryzen 5 1600',
        memory: '12 GB RAM',
        graphics: 'GeForce GTX 1060 6GB / Radeon RX 580 8GB',
        storage: '70 GB SSD',
      },
      recommended: {
        os: '64-bit Windows 10/11',
        processor: 'Core i7-12700 / Ryzen 7 7800X3D',
        memory: '16 GB RAM',
        graphics: 'GeForce RTX 2060 SUPER / Radeon RX 5700 XT',
        storage: '70 GB NVMe SSD',
      },
    },
    reviews: [
      {
        id: 'cp-1',
        author: 'NightCityV',
        avatarColor: '#ef4444',
        rating: 5,
        hoursPlayed: 132,
        date: '2026-10-28',
        comment:
          'After 2.0, the combat and Night City immersion are phenomenal.',
        verifiedPurchase: true,
      },
    ],
    art: {
      scene: 'cyber-city',
      primary: '#1f0915',
      secondary: '#450d21',
      accent: '#f43f5e',
      glow: '#facc15',
    },
    miniGameMode: 'cyber-dodge',
    coverImage:
      'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1091500/48a93d6445a67520ea49833c93dae8f2e68fc540/header_alt_assets_9.jpg?t=1794474878',
    screenshots: [
      {
        title: 'Watson Neon Skyline',
        caption: 'Holographic megabuildings towering above rain-soaked streets.',
        variant: 0,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1091500/ss_2f649b68d579bf87011487d29bc4ccbfdd97d34f.600x338.jpg?t=1794474878',
      },
      {
        title: 'Arasaka Waterfront',
        caption: 'High-speed vehicle chases across corporate highways.',
        variant: 1,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1091500/900f9bda156599fcd235f08ffb64667f9baa1afe/ss_900f9bda156599fcd235f08ffb64667f9baa1afe.600x338.jpg?t=1794474878',
      },
      {
        title: 'Ripperdoc Clinic',
        caption: 'Install Sandevistan and Mantis Blades.',
        variant: 2,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1091500/f678ed77c2fe7060ac9c64e32e1472e3ec3ab7dc/ss_f678ed77c2fe7060ac9c64e32e1472e3ec3ab7dc.600x338.jpg?t=1794474878',
      },
    ],
  },
  {
    id: 'black-myth-wukong',
    slug: 'black-myth-wukong',
    title: 'Black Myth: Wukong',
    tagline: 'Action RPG rooted in Chinese mythology—face mighty foes as the Destined One.',
    developer: 'Game Science',
    publisher: 'Game Science',
    releaseDate: '2024-08-20',
    price: 2599.0,
    isFree: false,
    isTopGame: true,
    isSteamPopular: true,
    topRank: 4,
    isFeatured: true,
    rating: 4.9,
    reviewCount: 790500,
    activePlayers: '94.2K',
    genres: ['Action', 'RPG'],
    tags: ['Steam Hit', 'Mythology', 'Boss Rush', 'Singleplayer'],
    platforms: ['PC', 'Console'],
    ageRating: 'M (17+)',
    description:
      'Set out as the Destined One to venture into the challenges and marvels ahead, uncovering the obscured truth beneath a glorious legend.',
    longDescription: [
      'Wield the legendary staff across breathtaking ancient temples, snow-capped peaks, and bamboo forests. Combine martial arts stances with mystical transformations and immobilizing spells.',
      'Face over 80 unique Yaoguai chiefs and kings inspired by Journey to the West.',
    ],
    features: [
      'Fluid staff combat with Smash, Pillar, and Thrust stances',
      'Shapeshifting transformations and iconic Monkey King spells',
      'Unreal Engine 5 visuals with cinematic boss encounters',
    ],
    systemReqs: {
      minimum: {
        os: 'Windows 10 64-bit',
        processor: 'Intel Core i5-8400 / AMD Ryzen 5 1600',
        memory: '16 GB RAM',
        graphics: 'NVIDIA GTX 1060 6GB / AMD RX 580 8GB',
        storage: '130 GB SSD',
      },
      recommended: {
        os: 'Windows 10/11 64-bit',
        processor: 'Intel Core i7-9700 / AMD Ryzen 5 5500',
        memory: '16 GB RAM',
        graphics: 'NVIDIA RTX 2060 / AMD RX 5700 XT',
        storage: '130 GB SSD',
      },
    },
    reviews: [
      {
        id: 'bmw-1',
        author: 'SageEqual',
        avatarColor: '#dc2626',
        rating: 5,
        hoursPlayed: 56,
        date: '2026-11-10',
        comment:
          'Every chapter boss and animated cutscene is jaw-dropping.',
        verifiedPurchase: true,
      },
    ],
    art: {
      scene: 'dark-citadel',
      primary: '#1a0a08',
      secondary: '#3b150e',
      accent: '#fb923c',
      glow: '#dc2626',
    },
    miniGameMode: 'reactor-core',
    coverImage:
      'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2358720/header.jpg?t=1760601605',
    screenshots: [
      {
        title: 'Black Wind Mountain',
        caption: 'Mist-wrapped shrines guarded by ancient beasts.',
        variant: 0,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2358720/ss_86c4b7462bba219a0d0b89931a35812b9f188976.600x338.jpg?t=1760601605',
      },
      {
        title: 'Pagoda Realm',
        caption: 'Towering spirit-lit halls of the New West.',
        variant: 1,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2358720/ss_d9391ab31a4d15dddf7ba4949bfa44f5d9170580.600x338.jpg?t=1760601605',
      },
      {
        title: 'Mount Huaguo',
        caption: 'Reclaim the relics of the Great Sage.',
        variant: 2,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2358720/ss_524a39da392ee83dde091033562bc719d46b5838.600x338.jpg?t=1760601605',
      },
    ],
  },
  {
    id: 'dota-2',
    slug: 'dota-2',
    title: 'Dota 2',
    tagline: 'Every day, millions of players worldwide enter battle as one of over 120 Dota heroes.',
    developer: 'Valve',
    publisher: 'Valve',
    releaseDate: '2013-07-09',
    price: 0,
    isFree: true,
    isTopGame: true,
    isSteamPopular: true,
    topRank: 5,
    rating: 4.7,
    reviewCount: 2340000,
    activePlayers: '612.8K',
    genres: ['Strategy', 'Action'],
    tags: ['Free to Play', 'Steam Hit', 'MOBA', 'Esports'],
    platforms: ['PC'],
    ageRating: 'T (13+)',
    description:
      'Deepest free-to-play 5v5 MOBA on Steam—every single hero is completely free from your first match.',
    longDescription: [
      'Whether it is your 10th hour of play or 1,000th, there is always something new to discover in Dota 2. With regular gameplay patches and over 120 unique heroes, no two matches ever play out the same.',
      'Play completely free with full access to ranked matchmaking, Turbo mode, and community Arcade custom games.',
    ],
    features: [
      'All 120+ heroes unlocked completely free—zero pay-to-win',
      '5v5 strategic lanes, Roshan objectives, and high-ground sieges',
      'Built-in replay theater, live esports spectating & Arcade mods',
    ],
    systemReqs: {
      minimum: {
        os: 'Windows 7 or newer',
        processor: 'Dual core from Intel or AMD at 2.8 GHz',
        memory: '4 GB RAM',
        graphics: 'NVIDIA GeForce 8600/9600GT / ATI Radeon HD2600/3600',
        storage: '60 GB available space',
      },
      recommended: {
        os: 'Windows 10/11',
        processor: 'Intel Core i5 / AMD Ryzen 5',
        memory: '8 GB RAM',
        graphics: 'NVIDIA GTX 1060 / AMD RX 580',
        storage: '60 GB SSD',
      },
    },
    reviews: [
      {
        id: 'dota-1',
        author: 'InvokerPH',
        avatarColor: '#e11d48',
        rating: 5,
        hoursPlayed: 3200,
        date: '2026-11-18',
        comment:
          'Infinite strategic depth and every hero is free on day one.',
        verifiedPurchase: false,
      },
    ],
    art: {
      scene: 'chrono-rift',
      primary: '#22090e',
      secondary: '#4a101b',
      accent: '#f87171',
      glow: '#fbbf24',
    },
    miniGameMode: 'cyber-dodge',
    coverImage:
      'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/570/header.jpg?t=1791407503',
    screenshots: [
      {
        title: 'Radiant vs Dire River',
        caption: 'High-stakes teamfights over Roshan pit control.',
        variant: 0,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/570/ss_ad8eee787704745ccdecdfde3a5cd2733704898d.600x338.jpg?t=1791407503',
      },
      {
        title: 'High-Ground Siege',
        caption: 'Coordinated buybacks and ultimate combos.',
        variant: 1,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/570/ss_7ab506679d42bfc0c0e40639887176494e0466d9.600x338.jpg?t=1791407503',
      },
      {
        title: 'Hero Draft Phase',
        caption: 'Counter-pick across 120+ unique heroes.',
        variant: 2,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/570/ss_c9118375a2400278590f29a3537769c986ef6e39.600x338.jpg?t=1791407503',
      },
    ],
  },
  {
    id: 'baldurs-gate-3',
    slug: 'baldurs-gate-3',
    title: "Baldur's Gate 3",
    tagline: 'Gather your party and return to the Forgotten Realms in a tale of fellowship and betrayal.',
    developer: 'Larian Studios',
    publisher: 'Larian Studios',
    releaseDate: '2023-08-03',
    price: 2599.0,
    isFree: false,
    isTopGame: true,
    isSteamPopular: true,
    topRank: 6,
    rating: 4.9,
    reviewCount: 625800,
    activePlayers: '81.5K',
    genres: ['RPG', 'Strategy'],
    tags: ['Steam Hit', 'Turn-Based', 'Story Rich', 'Co-op'],
    platforms: ['PC', 'Console'],
    ageRating: 'M (17+)',
    description:
      'An acclaimed next-gen D&D RPG where every dialogue roll, tactical spell, and party choice reshapes the story.',
    longDescription: [
      'Abducted, infected, lost. You are turning into a monster, but as the corruption inside you grows, so does your power. Forged in the Forgotten Realms, Baldur’s Gate 3 offers unprecedented player freedom.',
      'Play solo or up to 4-player online co-op across three massive acts filled with memorable companions.',
    ],
    features: [
      '12 classes, 46 subclasses, and 600+ spells and actions',
      'Turn-based tactical combat with environmental verticality & physics',
      'Full 4-player online co-op and split-screen support',
    ],
    systemReqs: {
      minimum: {
        os: 'Windows 10 64-bit',
        processor: 'Intel I5 4690 / AMD FX 8350',
        memory: '8 GB RAM',
        graphics: 'Nvidia GTX 970 / RX 480 (4GB+ VRAM)',
        storage: '150 GB SSD',
      },
      recommended: {
        os: 'Windows 10/11 64-bit',
        processor: 'Intel i7 8700K / AMD r5 3600',
        memory: '16 GB RAM',
        graphics: 'Nvidia 2060 Super / RX 5700 XT (8GB+ VRAM)',
        storage: '150 GB SSD',
      },
    },
    reviews: [
      {
        id: 'bg3-1',
        author: 'PaladinOath',
        avatarColor: '#be123c',
        rating: 5,
        hoursPlayed: 195,
        date: '2026-10-22',
        comment:
          'Unbelievable reactivity. Every playthrough feels completely different.',
        verifiedPurchase: true,
      },
    ],
    art: {
      scene: 'void-horizon',
      primary: '#1f0b18',
      secondary: '#3d122c',
      accent: '#fb7185',
      glow: '#f59e0b',
    },
    miniGameMode: 'reactor-core',
    coverImage:
      'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1086940/48a2fcbda8565bb45025e98fd8ebde8a7203f6a0/header.jpg?t=1777363040',
    screenshots: [
      {
        title: 'Emerald Grove',
        caption: 'Navigate faction conflicts on the Sword Coast.',
        variant: 0,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1086940/ss_c73bc54415178c07fef85f54ee26621728c77504.600x338.jpg?t=1777363040',
      },
      {
        title: 'Underdark Cavern',
        caption: 'Tactical turn-based ambush in bioluminescent ruins.',
        variant: 1,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1086940/ss_73d93bea842b93914d966622104dcb8c0f42972b.600x338.jpg?t=1777363040',
      },
      {
        title: 'Baldur’s Gate City',
        caption: 'Unravel the Elder Brain conspiracy.',
        variant: 2,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1086940/ss_cf936d31061b58e98e0c646aee00e6030c410cda.600x338.jpg?t=1777363040',
      },
    ],
  },
  {
    id: 'apex-legends',
    slug: 'apex-legends',
    title: 'Apex Legends™',
    tagline: 'Free-to-play hero shooter where legendary competitors battle for glory across the Frontier.',
    developer: 'Respawn Entertainment',
    publisher: 'Electronic Arts',
    releaseDate: '2020-11-04',
    price: 0,
    isFree: true,
    isTopGame: false,
    isSteamPopular: true,
    rating: 4.6,
    reviewCount: 954000,
    activePlayers: '198.3K',
    genres: ['Action', 'Sci-Fi'],
    tags: ['Free to Play', 'Steam Hit', 'Battle Royale', 'Crossplay'],
    platforms: ['PC', 'Console', 'Cloud Play'],
    ageRating: 'T (13+)',
    description:
      'Master an ever-growing roster of diverse Legends, deep tactical squad play, and bold movement mechanics.',
    longDescription: [
      'Conquer with character in Apex Legends, a free-to-play Hero Shooter where legendary characters with powerful abilities team up to battle for fame & fortune on the fringes of the Frontier.',
    ],
    features: [
      'Free to play across Trios, Duos, Ranked Leagues & Mixtape modes',
      '25+ Legends with unique tactical and ultimate abilities',
      'Fluid slide-jump movement and responsive ping communication',
    ],
    systemReqs: {
      minimum: {
        os: '64-bit Windows 10',
        processor: 'AMD FX 4350 / Intel Core i3 6300',
        memory: '6 GB RAM',
        graphics: 'AMD Radeon HD 7730 / NVIDIA GeForce GT 640',
        storage: '75 GB available space',
      },
      recommended: {
        os: '64-bit Windows 10/11',
        processor: 'Ryzen 5 CPU / Intel Core i5 3570K',
        memory: '8 GB RAM',
        graphics: 'AMD Radeon R9 290 / NVIDIA GeForce GTX 970',
        storage: '75 GB SSD',
      },
    },
    reviews: [
      {
        id: 'apx-1',
        author: 'WraithMain',
        avatarColor: '#dc2626',
        rating: 5,
        hoursPlayed: 410,
        date: '2026-11-12',
        comment:
          'Fastest movement and ping system in any free battle royale.',
        verifiedPurchase: false,
      },
    ],
    art: {
      scene: 'orbital-station',
      primary: '#26080d',
      secondary: '#4c0f19',
      accent: '#ef4444',
      glow: '#f97316',
    },
    miniGameMode: 'starfighter',
    coverImage:
      'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1172470/4219c147f1e094297c726d537518babba7f3ae2d/header.jpg?t=1794958367',
    screenshots: [
      {
        title: 'World’s Edge Drop',
        caption: 'Squad up and drop hot onto contested supply bins.',
        variant: 0,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1172470/61bab081f3fdc1373da42fa962497ed2ea760890/ss_61bab081f3fdc1373da42fa962497ed2ea760890.600x338.jpg?t=1794958367',
      },
      {
        title: 'Olympus Rift',
        caption: 'Vertical zipline rotations and third-party ambushes.',
        variant: 1,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1172470/51c8778e7d61d7834436c2e68084b17243711505/ss_51c8778e7d61d7834436c2e68084b17243711505.600x338.jpg?t=1794958367',
      },
      {
        title: 'Final Ring',
        caption: 'Synchronize Legend ultimates for the Champion title.',
        variant: 2,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1172470/f591a8185a61079f0d43ef2a59002f00ef496ffd/ss_f591a8185a61079f0d43ef2a59002f00ef496ffd.600x338.jpg?t=1794958367',
      },
    ],
  },
  {
    id: 'warframe',
    slug: 'warframe',
    title: 'Warframe',
    tagline: 'Awaken as an unstoppable warrior in this story-driven free-to-play online action RPG.',
    developer: 'Digital Extremes',
    publisher: 'Digital Extremes',
    releaseDate: '2013-03-25',
    price: 0,
    isFree: true,
    isTopGame: false,
    isSteamPopular: true,
    rating: 4.8,
    reviewCount: 602000,
    activePlayers: '76.4K',
    genres: ['Sci-Fi', 'Action', 'RPG'],
    tags: ['Free to Play', 'Steam Hit', 'Co-op', 'Looter Shooter'],
    platforms: ['PC', 'Console', 'Cloud Play'],
    ageRating: 'M (17+)',
    description:
      'Bullet-jump across the Origin System with 55+ customizable bio-metal Warframes in sleek 4-player co-op.',
    longDescription: [
      'Confront warring factions throughout a sprawling interplanetary system as you follow the guidance of the mysterious Lotus. Level up your Warframe, build a deadly arsenal, and explore open-world landscapes entirely for free.',
    ],
    features: [
      '100% Free to Play with cinematic story quests and open worlds',
      '55+ Warframes and hundreds of customizable weapons',
      'Cross-platform play and cross-save progression',
    ],
    systemReqs: {
      minimum: {
        os: 'Windows 10 64-bit',
        processor: 'Intel Core i7 860 / AMD FX-4170',
        memory: '4 GB RAM',
        graphics: 'DirectX 11+ capable GPU',
        storage: '50 GB available space',
      },
      recommended: {
        os: 'Windows 11 64-bit',
        processor: 'Intel Core i5-10400 / AMD Ryzen 5 3600',
        memory: '16 GB RAM',
        graphics: 'NVIDIA GTX 1660 / AMD RX 580',
        storage: '50 GB SSD',
      },
    },
    reviews: [
      {
        id: 'wf-1',
        author: 'TennoPrime',
        avatarColor: '#b91c1c',
        rating: 5,
        hoursPlayed: 890,
        date: '2026-10-05',
        comment:
          'Incredible amount of free content and buttery-smooth parkour.',
        verifiedPurchase: false,
      },
    ],
    art: {
      scene: 'mech-arena',
      primary: '#1c090e',
      secondary: '#360e1a',
      accent: '#fb7185',
      glow: '#fda4af',
    },
    miniGameMode: 'cyber-dodge',
    coverImage:
      'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/230410/1a3e7c2a05ce4e5cad5ac4c7e858cf5b0934704e/header.jpg?t=1794847104',
    screenshots: [
      {
        title: 'Plains of Eidolon',
        caption: 'Soar over open-world bounties with Archwing flight.',
        variant: 0,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/230410/ss_2e4077f215eccde84171a4b8e0f2bc8a3264c776.600x338.jpg?t=1794847104',
      },
      {
        title: 'Orokin Void',
        caption: 'Crack Void Relics for Prime Warframe blueprints.',
        variant: 1,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/230410/ss_0a541a8bf59e212870ea8d82260ac1b3ae2d0354.600x338.jpg?t=1794847104',
      },
      {
        title: 'Orbiter Arsenal',
        caption: 'Mod your frame and customize crimson armor sets.',
        variant: 2,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/230410/ss_ce00a212a29e9a6c1fc37b16dbd802b2844a901d.600x338.jpg?t=1794847104',
      },
    ],
  },
  {
    id: 'gta-v',
    slug: 'grand-theft-auto-v',
    title: 'Grand Theft Auto V',
    tagline: 'Explore the stunning world of Los Santos and Blaine County in the ultimate sandbox hit.',
    developer: 'Rockstar North',
    publisher: 'Rockstar Games',
    releaseDate: '2015-04-14',
    price: 1499.0,
    originalPrice: 1999.0,
    isFree: false,
    isTopGame: false,
    isSteamPopular: true,
    rating: 4.8,
    reviewCount: 1740000,
    activePlayers: '149.2K',
    genres: ['Action', 'Racing'],
    tags: ['Steam Hit', 'Open World', 'Multiplayer', 'Heists'],
    platforms: ['PC', 'Console'],
    ageRating: 'M (17+)',
    description:
      'Switch between three distinct protagonists across daring heists and jump into the massive shared world of GTA Online.',
    longDescription: [
      'When a young street hustler, a retired bank robber, and a terrifying psychopath find themselves entangled with the criminal underworld, they must pull off a series of dangerous heists to survive in a ruthless city.',
    ],
    features: [
      'Iconic triple-protagonist story campaign',
      'Full access to GTA Online heists, races, and criminal enterprises',
      'First-person mode & 4K 60+ FPS PC optimization',
    ],
    systemReqs: {
      minimum: {
        os: 'Windows 10 64-bit',
        processor: 'Intel Core 2 Quad Q6600 / AMD Phenom 9850',
        memory: '4 GB RAM',
        graphics: 'NVIDIA 9800 GT 1GB / AMD HD 4870 1GB',
        storage: '110 GB available space',
      },
      recommended: {
        os: 'Windows 10/11 64-bit',
        processor: 'Intel Core i5 3470 / AMD X8 FX-8350',
        memory: '8 GB RAM',
        graphics: 'NVIDIA GTX 660 2GB / AMD HD 7870 2GB',
        storage: '110 GB SSD',
      },
    },
    reviews: [
      {
        id: 'gta-1',
        author: 'LosSantosPH',
        avatarColor: '#dc2626',
        rating: 5,
        hoursPlayed: 520,
        date: '2026-11-01',
        comment:
          'Timeless open world. Heists with friends never get old.',
        verifiedPurchase: true,
      },
    ],
    art: {
      scene: 'neon-circuit',
      primary: '#230b0d',
      secondary: '#451218',
      accent: '#f87171',
      glow: '#facc15',
    },
    miniGameMode: 'drift-reflex',
    coverImage:
      'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3240220/header.jpg?t=1781187782',
    screenshots: [
      {
        title: 'Vinewood Hills',
        caption: 'Cruise above downtown Los Santos at sunset.',
        variant: 0,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3240220/d61184a98c1cf2db2b08b2999c04b0519e3615bb/ss_d61184a98c1cf2db2b08b2999c04b0519e3615bb.600x338.jpg?t=1781187782',
      },
      {
        title: 'Pacific Standard Heist',
        caption: 'High-stakes armored escapes across the highway.',
        variant: 1,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3240220/8340fd391012e12be7e4c02e65801a2648a6b60e/ss_8340fd391012e12be7e4c02e65801a2648a6b60e.600x338.jpg?t=1781187782',
      },
      {
        title: 'Los Santos Customs',
        caption: 'Upgrade turbo, armor, and matte crimson paint.',
        variant: 2,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3240220/f2e70b5823510daa062293ff0b03821e1dee2d37/ss_f2e70b5823510daa062293ff0b03821e1dee2d37.600x338.jpg?t=1781187782',
      },
    ],
  },
  {
    id: 'red-dead-2',
    slug: 'red-dead-redemption-2',
    title: 'Red Dead Redemption 2',
    tagline: 'Winner of over 175 Game of the Year Awards—an epic tale of outlaw loyalty in 1899 America.',
    developer: 'Rockstar Games',
    publisher: 'Rockstar Games',
    releaseDate: '2019-12-05',
    price: 2390.0,
    isFree: false,
    isTopGame: false,
    isSteamPopular: true,
    rating: 4.9,
    reviewCount: 612300,
    activePlayers: '58.4K',
    genres: ['Action', 'RPG'],
    tags: ['Steam Hit', 'Story Rich', 'Western', 'Open World'],
    platforms: ['PC', 'Console'],
    ageRating: 'M (17+)',
    description:
      'As Arthur Morgan and the Van der Linde gang flee across the rugged heartland, choose between your ideals and loyalty.',
    longDescription: [
      'America, 1899. After a robbery goes badly wrong in the western town of Blackwater, Arthur Morgan and the Van der Linde gang are forced to flee. With federal agents and bounty hunters massing on their heels, the gang must rob, steal, and fight across the rugged heartland.',
    ],
    features: [
      'Living, breathing frontier ecosystem with dynamic wildlife & weather',
      'Unforgettable narrative campaign + Red Dead Online included',
      'Photorealistic PC graphics with unlocked frame rates',
    ],
    systemReqs: {
      minimum: {
        os: 'Windows 10 64-bit',
        processor: 'Intel Core i5-2500K / AMD FX-6300',
        memory: '8 GB RAM',
        graphics: 'Nvidia GeForce GTX 770 2GB / AMD Radeon R9 280 3GB',
        storage: '150 GB available space',
      },
      recommended: {
        os: 'Windows 10/11 64-bit',
        processor: 'Intel Core i7-4770K / AMD Ryzen 5 1500X',
        memory: '12 GB RAM',
        graphics: 'Nvidia GeForce GTX 1060 6GB / AMD Radeon RX 480 4GB',
        storage: '150 GB SSD',
      },
    },
    reviews: [
      {
        id: 'rdr-1',
        author: 'ArthurM_PH',
        avatarColor: '#991b1b',
        rating: 5,
        hoursPlayed: 185,
        date: '2026-10-19',
        comment:
          'Greatest storytelling in gaming history. Worth every peso.',
        verifiedPurchase: true,
      },
    ],
    art: {
      scene: 'desert-ops',
      primary: '#260c09',
      secondary: '#4c140e',
      accent: '#f59e0b',
      glow: '#dc2626',
    },
    miniGameMode: 'starfighter',
    coverImage:
      'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1174180/header.jpg?t=1759502961',
    screenshots: [
      {
        title: 'Heartlands Camp',
        caption: 'Ride out at dawn from Horseshoe Overlook.',
        variant: 0,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1174180/ss_66b553f4c209476d3e4ce25fa4714002cc914c4f.600x338.jpg?t=1759502961',
      },
      {
        title: 'Saint Denis Streets',
        caption: 'Gas-lit cobblestones of the industrial south.',
        variant: 1,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1174180/ss_bac60bacbf5da8945103648c08d27d5e202444ca.600x338.jpg?t=1759502961',
      },
      {
        title: 'Dead Eye Duel',
        caption: 'Slow-motion precision draw against rival gunslingers.',
        variant: 2,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1174180/ss_668dafe477743f8b50b818d5bbfcec669e9ba93e.600x338.jpg?t=1759502961',
      },
    ],
  },
  {
    id: 'forza-horizon-5',
    slug: 'forza-horizon-5',
    title: 'Forza Horizon 5',
    tagline: 'Your Ultimate Horizon Adventure awaits—explore the vibrant open landscapes of Mexico.',
    developer: 'Playground Games',
    publisher: 'Xbox Game Studios',
    releaseDate: '2021-11-09',
    price: 2499.0,
    isFree: false,
    isTopGame: false,
    isSteamPopular: true,
    rating: 4.8,
    reviewCount: 194200,
    activePlayers: '29.7K',
    genres: ['Racing', 'Action'],
    tags: ['Steam Hit', 'Open World', 'Driving', 'Multiplayer'],
    platforms: ['PC', 'Console', 'Cloud Play'],
    ageRating: 'E (Everyone)',
    description:
      'Lead breathtaking expeditions across deserts, jungles, historic cities, and a snow-capped volcano in hundreds of iconic cars.',
    longDescription: [
      'Discover a world of striking contrast and beauty. Race through towering dust storms and intense tropical storms as Mexico’s unique, dynamic seasons change the world every week.',
    ],
    features: [
      'Over 700 iconic licensed supercars, rally monsters, and classics',
      'Diverse open-world biomes with seasonal weather events',
      'EventLab custom race creator & Horizon Open multiplayer',
    ],
    systemReqs: {
      minimum: {
        os: 'Windows 10 version 15063.0 or higher',
        processor: 'Intel i5-4460 / AMD Ryzen 3 1200',
        memory: '8 GB RAM',
        graphics: 'NVidia GTX 970 / AMD RX 470',
        storage: '110 GB available space',
      },
      recommended: {
        os: 'Windows 10/11',
        processor: 'Intel i5-8400 / AMD Ryzen 5 1500X',
        memory: '16 GB RAM',
        graphics: 'NVidia GTX 1070 / AMD RX 590',
        storage: '110 GB SSD',
      },
    },
    reviews: [
      {
        id: 'fh5-1',
        author: 'DriftManila',
        avatarColor: '#ef4444',
        rating: 5,
        hoursPlayed: 92,
        date: '2026-10-08',
        comment:
          'Smooth 120fps arcade-sim driving with an unbeatable car roster.',
        verifiedPurchase: true,
      },
    ],
    art: {
      scene: 'neon-circuit',
      primary: '#24070e',
      secondary: '#4d0e1d',
      accent: '#fb7185',
      glow: '#f97316',
    },
    miniGameMode: 'drift-reflex',
    coverImage:
      'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1551360/header.jpg?t=1788546569',
    screenshots: [
      {
        title: 'Guanajuato Sprint',
        caption: 'Thread colorful hillside tunnels at 320 km/h.',
        variant: 0,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1551360/ss_cf56e25a0290556ba83229eb0ab370d10be0407c.600x338.jpg?t=1788546569',
      },
      {
        title: 'Gran Caldera Drift',
        caption: 'Hairpin switchbacks up the volcanic summit.',
        variant: 1,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1551360/ss_00f0090174380eeaf8753bd3d1028b6772c3aebf.600x338.jpg?t=1788546569',
      },
      {
        title: 'Horizon Festival',
        caption: 'Tune suspension, aero, and twin-turbo upgrades.',
        variant: 2,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1551360/ss_b65236b365315ebb6da6114ce42cd74b59cab3c8.600x338.jpg?t=1788546569',
      },
    ],
  },
  {
    id: 'resident-evil-4',
    slug: 'resident-evil-4',
    title: 'Resident Evil 4',
    tagline: 'Survival is just the beginning. Experience modernized survival horror at its finest.',
    developer: 'CAPCOM Co., Ltd.',
    publisher: 'CAPCOM Co., Ltd.',
    releaseDate: '2023-03-24',
    price: 2099.0,
    originalPrice: 2499.0,
    isFree: false,
    isTopGame: false,
    isSteamPopular: true,
    rating: 4.9,
    reviewCount: 158900,
    activePlayers: '18.6K',
    genres: ['Horror', 'Action'],
    tags: ['Steam Hit', 'Survival Horror', 'Zombies', 'Remake'],
    platforms: ['PC', 'Console'],
    ageRating: 'M (17+)',
    description:
      'Six years after the biological disaster in Raccoon City, agent Leon S. Kennedy ventures into a secluded European village.',
    longDescription: [
      'Resident Evil 4 preserves the essence of the original game while introducing modernized gameplay, a reimagined storyline, and vividly detailed RE Engine graphics.',
      'Parry chainsaws with your combat knife, manage your attache case inventory, and survive relentless encounters.',
    ],
    features: [
      'Tactical knife parry & stealth takedown combat mechanics',
      'Iconic attache case weapon tuning & Merchant upgrades',
      'Mercenaries arcade score-attack mode included',
    ],
    systemReqs: {
      minimum: {
        os: 'Windows 10 (64 bit)',
        processor: 'AMD Ryzen 3 1200 / Intel Core i5-7500',
        memory: '8 GB RAM',
        graphics: 'AMD Radeon RX 560 4GB / NVIDIA GTX 1050 Ti 4GB',
        storage: '67 GB available space',
      },
      recommended: {
        os: 'Windows 10/11 (64 bit)',
        processor: 'AMD Ryzen 5 3600 / Intel Core i7 8700',
        memory: '16 GB RAM',
        graphics: 'AMD Radeon RX 5700 / NVIDIA GTX 1070',
        storage: '67 GB SSD',
      },
    },
    reviews: [
      {
        id: 're4-1',
        author: 'LeonKennedyPH',
        avatarColor: '#dc2626',
        rating: 5,
        hoursPlayed: 47,
        date: '2026-11-16',
        comment:
          'Parrying a chainsaw mid-swing never stops being thrilling.',
        verifiedPurchase: true,
      },
    ],
    art: {
      scene: 'frost-fortress',
      primary: '#190609',
      secondary: '#360b12',
      accent: '#f43f5e',
      glow: '#ef4444',
    },
    miniGameMode: 'cyber-dodge',
    coverImage:
      'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2050650/header.jpg?t=1772502922',
    screenshots: [
      {
        title: 'The Village Square',
        caption: 'Hold out until the church bell tolls.',
        variant: 0,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2050650/ss_59d1b19964cc532213df92c8287b75a0bffeb33c.600x338.jpg?t=1772502922',
      },
      {
        title: 'Salazar Castle',
        caption: 'Torchlit halls teeming with zealot ambushes.',
        variant: 1,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2050650/ss_ab807f8ad9e968a620777caf483cb6020367b9ee.600x338.jpg?t=1772502922',
      },
      {
        title: 'Merchant’s Workshop',
        caption: 'Trade spinels and tune firepower.',
        variant: 2,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2050650/ss_0442f7fb4327d79802c2db8ea8d23d228a28d896.600x338.jpg?t=1772502922',
      },
    ],
  },
  {
    id: 'hollow-knight',
    slug: 'hollow-knight',
    title: 'Hollow Knight',
    tagline: 'Forge your own path in Hallownest! An epic hand-drawn action adventure through a ruined kingdom.',
    developer: 'Team Cherry',
    publisher: 'Team Cherry',
    releaseDate: '2017-02-24',
    price: 449.95,
    isFree: false,
    isTopGame: false,
    isSteamPopular: true,
    rating: 4.9,
    reviewCount: 368400,
    activePlayers: '24.1K',
    genres: ['Indie', 'Action'],
    tags: ['Steam Hit', 'Metroidvania', 'Souls-like', '2D'],
    platforms: ['PC', 'Console'],
    ageRating: 'E10+',
    description:
      'Beneath the fading town of Dirtmouth sleeps an ancient kingdom. Explore twisting caverns, battle tainted creatures, and befriend bizarre bugs.',
    longDescription: [
      'Hollow Knight is a classically styled 2D action adventure across a vast interconnected world. Chart uncharted subterranean cities, unlock new movement abilities, and equip powerful Charms.',
    ],
    features: [
      'Vast interconnected hand-drawn world with 40+ memorable bosses',
      'Tight, responsive 2D platforming & nail-art combat',
      'Includes all 4 free content expansions (Godmaster, Grimm Troupe, etc.)',
    ],
    systemReqs: {
      minimum: {
        os: 'Windows 7 (64bit)',
        processor: 'Intel Core 2 Duo E5200',
        memory: '4 GB RAM',
        graphics: 'GeForce 9800GTX+ (1GB)',
        storage: '9 GB available space',
      },
      recommended: {
        os: 'Windows 10 (64bit)',
        processor: 'Intel Core i5',
        memory: '8 GB RAM',
        graphics: 'GeForce GTX 560+',
        storage: '9 GB available space',
      },
    },
    reviews: [
      {
        id: 'hk-1',
        author: 'KnightOfAsh',
        avatarColor: '#e11d48',
        rating: 5,
        hoursPlayed: 78,
        date: '2026-10-11',
        comment:
          'At ₱449.95 this has more heart and challenge than games 5x the price.',
        verifiedPurchase: true,
      },
    ],
    art: {
      scene: 'pixel-dungeon',
      primary: '#170812',
      secondary: '#2f0e22',
      accent: '#fda4af',
      glow: '#ef4444',
    },
    miniGameMode: 'cyber-dodge',
    coverImage:
      'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/367520/3c3489495136b26b34f8a9543c7f5645b99d388c/header.jpg?t=1776125684',
    screenshots: [
      {
        title: 'City of Tears',
        caption: 'Perpetual rain falling upon towering gothic spires.',
        variant: 0,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/367520/ss_5384f9f8b96a0b9934b2bc35a4058376211636d2.600x338.jpg?t=1776125684',
      },
      {
        title: 'Greenpath Ruins',
        caption: 'Overgrown mossy caverns and elusive rivals.',
        variant: 1,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/367520/ss_d5b6edd94e77ba6db31c44d8a3c09d807ab27751.600x338.jpg?t=1776125684',
      },
      {
        title: 'Pantheon Arena',
        caption: 'Test your Charm build in the Godhome boss rush.',
        variant: 2,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/367520/ss_a81e4231cc8d55f58b51a4a938898af46503cae5.600x338.jpg?t=1776125684',
      },
    ],
  },
  {
    id: 'pubg-battlegrounds',
    slug: 'pubg-battlegrounds',
    title: 'PUBG: BATTLEGROUNDS',
    tagline: 'Land, loot, and outsurvive 99 other players in the iconic free-to-play battle royale.',
    developer: 'PUBG Studios',
    publisher: 'KRAFTON, Inc.',
    releaseDate: '2017-12-21',
    price: 0,
    isFree: true,
    isTopGame: true,
    isSteamPopular: true,
    topRank: 7,
    rating: 4.5,
    reviewCount: 2450000,
    activePlayers: '485.2K',
    genres: ['Action', 'Strategy'],
    tags: ['Free to Play', 'Steam Hit', 'Battle Royale', 'Shooter'],
    platforms: ['PC', 'Console'],
    ageRating: 'T (13+)',
    description:
      'Drop onto vast battlegrounds like Erangel, Miramar, and Taego, scavenge realistic weaponry, and fight to be the last squad standing.',
    longDescription: [
      'PUBG: BATTLEGROUNDS pioneered the modern battle royale genre on Steam. Every match begins with a parachute drop onto an expansive island where shrinking blue zones force intense tactical engagements.',
      'Completely free to play across Solo, Duo, and 4-player Squad modes with realistic ballistics and vehicles.',
    ],
    features: [
      '100% Free to Play battle royale across classic & rotating maps',
      'Authentic weapon ballistics, attachments, and tactical vehicles',
      'Ranked competitive seasons, Arcade TDM, and Clan systems',
    ],
    systemReqs: {
      minimum: {
        os: '64-bit Windows 10',
        processor: 'Intel Core i5-4430 / AMD FX-6300',
        memory: '8 GB RAM',
        graphics: 'NVIDIA GeForce GTX 960 2GB / AMD Radeon R7 370 2GB',
        storage: '40 GB available space',
      },
      recommended: {
        os: '64-bit Windows 10/11',
        processor: 'Intel Core i5-6600K / AMD Ryzen 5 1600',
        memory: '16 GB RAM',
        graphics: 'NVIDIA GeForce GTX 1060 3GB / AMD Radeon RX 580 4GB',
        storage: '40 GB SSD',
      },
    },
    reviews: [
      {
        id: 'pubg-1',
        author: 'ErangelChicken',
        avatarColor: '#dc2626',
        rating: 5,
        hoursPlayed: 940,
        date: '2026-11-14',
        comment:
          'Still the most intense final-circle gunfights on Steam.',
        verifiedPurchase: false,
      },
    ],
    art: {
      scene: 'desert-ops',
      primary: '#1f120b',
      secondary: '#3d2213',
      accent: '#f59e0b',
      glow: '#ef4444',
    },
    miniGameMode: 'starfighter',
    coverImage:
      'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/578080/841ea38bc58cabb70aef65365cf50bc2d79329d9/header.jpg?t=1792718193',
    screenshots: [
      {
        title: 'Erangel Drop Zone',
        caption: 'Parachute into Pochinki for early-game squad skirmishes.',
        variant: 0,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/578080/c16e2f2d122cae77a1cbaca19263df0f2d2214fa/ss_c16e2f2d122cae77a1cbaca19263df0f2d2214fa.600x338.jpg?t=1792718193',
      },
      {
        title: 'Final Blue Zone',
        caption: 'Smoke cover and ridge positioning for the Winner Winner Chicken Dinner.',
        variant: 1,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/578080/aa1c51a9b45c88e770b443d8d3cd28f3024b0760/ss_aa1c51a9b45c88e770b443d8d3cd28f3024b0760.600x338.jpg?t=1792718193',
      },
      {
        title: 'Supply Crate Rush',
        caption: 'Contest red-smoke air drops for AWM and Level 3 armor.',
        variant: 2,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/578080/bf9b3de5896d4ec7ef9531938b26946cded81fdf/ss_bf9b3de5896d4ec7ef9531938b26946cded81fdf.600x338.jpg?t=1792718193',
      },
    ],
  },
  {
    id: 'destiny-2',
    slug: 'destiny-2',
    title: 'Destiny 2',
    tagline: 'Dive into the free-to-play sci-fi MMO FPS and defend humanity’s Last City.',
    developer: 'Bungie',
    publisher: 'Bungie',
    releaseDate: '2019-10-01',
    price: 0,
    isFree: true,
    isTopGame: false,
    isSteamPopular: true,
    rating: 4.6,
    reviewCount: 625000,
    activePlayers: '64.3K',
    genres: ['Sci-Fi', 'Action', 'RPG'],
    tags: ['Free to Play', 'Steam Hit', 'Co-op', 'Looter Shooter'],
    platforms: ['PC', 'Console', 'Cloud Play'],
    ageRating: 'T (13+)',
    description:
      'Choose your Guardian class—Titan, Hunter, or Warlock—and wield elemental Light and Darkness across cinematic strikes and raids.',
    longDescription: [
      'Destiny 2 is an action MMO with a single evolving world that you and your friends can join anytime, anywhere, absolutely free.',
      'Customize exotic weapons, unlock Void, Solar, and Arc subclasses, and conquer 6-player raids or Crucible PvP.',
    ],
    features: [
      'Free to Play access to Strikes, Gambit, Crucible PvP & Legacy Raids',
      'Three distinct Guardian classes with deep buildcrafting',
      'Cross-play and cross-save across PC and consoles',
    ],
    systemReqs: {
      minimum: {
        os: 'Windows 10 64-bit',
        processor: 'Intel Core i3-3250 / AMD FX-4350',
        memory: '6 GB RAM',
        graphics: 'NVIDIA GeForce GTX 660 2GB / AMD Radeon HD 7850 2GB',
        storage: '105 GB available space',
      },
      recommended: {
        os: 'Windows 10/11 64-bit',
        processor: 'Intel Core i5-2400 / AMD Ryzen R5 1600X',
        memory: '8 GB RAM',
        graphics: 'NVIDIA GeForce GTX 970 4GB / AMD R9 390 8GB',
        storage: '105 GB SSD',
      },
    },
    reviews: [
      {
        id: 'd2-1',
        author: 'GuardianPH',
        avatarColor: '#b91c1c',
        rating: 5,
        hoursPlayed: 670,
        date: '2026-10-25',
        comment:
          'Crisp gunplay and unforgettable 6-player raid mechanics.',
        verifiedPurchase: false,
      },
    ],
    art: {
      scene: 'orbital-station',
      primary: '#160914',
      secondary: '#331129',
      accent: '#f43f5e',
      glow: '#fb923c',
    },
    miniGameMode: 'starfighter',
    coverImage:
      'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1085660/0ccf0dc0a8c4ec078db7ab99ddc820b2fa884441/header.jpg?t=1781815889',
    screenshots: [
      {
        title: 'The Last City Tower',
        caption: 'Gear up at the Vanguard hub before launching into orbit.',
        variant: 0,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1085660/d7038cee22b9de60003e7bbc07d65069ad6044ab/ss_d7038cee22b9de60003e7bbc07d65069ad6044ab.600x338.jpg?t=1781815889',
      },
      {
        title: 'Vanguard Strike Ops',
        caption: 'Chain Solar and Void supers through alien strongholds.',
        variant: 1,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1085660/766aedcb8d2eb8fcb08002919ee10f5ac6c02d79/ss_766aedcb8d2eb8fcb08002919ee10f5ac6c02d79.600x338.jpg?t=1781815889',
      },
      {
        title: 'Crucible Arena',
        caption: 'Fast-paced competitive PvP with exotic loadouts.',
        variant: 2,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1085660/d3a51ac12ac9b30af96b7e7a5bcef8f56abf5ca4/ss_d3a51ac12ac9b30af96b7e7a5bcef8f56abf5ca4.600x338.jpg?t=1781815889',
      },
    ],
  },
  {
    id: 'naraka-bladepoint',
    slug: 'naraka-bladepoint',
    title: 'NARAKA: BLADEPOINT',
    tagline: 'Free-to-play 60-player mythic martial arts battle royale with grapple parkour.',
    developer: '24 Entertainment',
    publisher: 'NetEase Games Global',
    releaseDate: '2021-08-12',
    price: 0,
    isFree: true,
    isTopGame: false,
    isSteamPopular: true,
    rating: 4.6,
    reviewCount: 418000,
    activePlayers: '148.7K',
    genres: ['Action'],
    tags: ['Free to Play', 'Steam Hit', 'Martial Arts', 'Battle Royale'],
    platforms: ['PC', 'Console'],
    ageRating: 'T (13+)',
    description:
      'Master katana parries, grappling hooks, and gravity-defying vertical combat across Morus Isle.',
    longDescription: [
      'NARAKA: BLADEPOINT reinvents melee battle royale with rock-paper-scissors clash mechanics—counter blue focus strikes, grapple onto rooftops, and unleash hero ultimates.',
      'Free to play across Solo, Duos, Trios, and Showdown PvE boss modes.',
    ],
    features: [
      'Free to Play martial arts melee & ranged combat',
      'Grappling hook traversal across temples, cliffs, and treetops',
      '20+ distinct heroes with customizable talents and weapon skins',
    ],
    systemReqs: {
      minimum: {
        os: 'Windows 10 64-bit',
        processor: 'Intel i5 4th generation / AMD FX 6300',
        memory: '8 GB RAM',
        graphics: 'NVIDIA GeForce GTX 750TI',
        storage: '35 GB available space',
      },
      recommended: {
        os: 'Windows 10/11 64-bit',
        processor: 'Intel i7 7th generation / Ryzen 5 3600',
        memory: '16 GB RAM',
        graphics: 'NVIDIA GeForce GTX 1060 6G',
        storage: '35 GB SSD',
      },
    },
    reviews: [
      {
        id: 'nb-1',
        author: 'BladeParry',
        avatarColor: '#dc2626',
        rating: 5,
        hoursPlayed: 210,
        date: '2026-11-09',
        comment:
          'Fastest melee combat on Steam and super smooth grappling movement.',
        verifiedPurchase: false,
      },
    ],
    art: {
      scene: 'dark-citadel',
      primary: '#22080a',
      secondary: '#450f14',
      accent: '#f87171',
      glow: '#f59e0b',
    },
    miniGameMode: 'cyber-dodge',
    coverImage:
      'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1203220/5857b2eed59cad31bea023c1b59fbb7c7064e222/header.jpg?t=1793846487',
    screenshots: [
      {
        title: 'Morus Isle Clash',
        caption: 'Grapple across pagoda roofs into 3-way katana duels.',
        variant: 0,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1203220/c54b4ae1cf41cc13f3912bdd177c1a498b21ea98/ss_c54b4ae1cf41cc13f3912bdd177c1a498b21ea98.600x338.jpg?t=1793846487',
      },
      {
        title: 'Focus Counter',
        caption: 'Read enemy animations to disarm and punish.',
        variant: 1,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1203220/5ea6e30dd4e21d32479f6215d5ff7bbab72a420e/ss_5ea6e30dd4e21d32479f6215d5ff7bbab72a420e.600x338.jpg?t=1793846487',
      },
      {
        title: 'Mythic Ultimate',
        caption: 'Transform the battlefield during the final Shadow Corruption.',
        variant: 2,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1203220/4917f5772fa384d7d2a29702e0479581673448b6/ss_4917f5772fa384d7d2a29702e0479581673448b6.600x338.jpg?t=1793846487',
      },
    ],
  },
  {
    id: 'helldivers-2',
    slug: 'helldivers-2',
    title: 'HELLDIVERS™ 2',
    tagline: 'Join the Helldivers and fight for freedom across a hostile galaxy in 4-player co-op.',
    developer: 'Arrowhead Game Studios',
    publisher: 'PlayStation Publishing LLC',
    releaseDate: '2024-02-08',
    price: 1990.0,
    isFree: false,
    isTopGame: true,
    isSteamPopular: true,
    topRank: 8,
    rating: 4.8,
    reviewCount: 685400,
    activePlayers: '72.9K',
    genres: ['Action', 'Sci-Fi'],
    tags: ['Steam Hit', 'Co-op', 'Third-Person Shooter', 'Squad'],
    platforms: ['PC', 'Console'],
    ageRating: 'M (17+)',
    description:
      'Call down orbital barrages, Eagle airstrikes, and sentry turrets with up to four friends against relentless alien swarms.',
    longDescription: [
      'Enlist in the Galaxy’s Last Line of Offence. Squad up in chaotic, cinematic 4-player co-op missions where friendly fire is always on and Stratagem codes decide survival.',
      'Liberate planets across the Galactic War as Terminids and Automatons push back in real time.',
    ],
    features: [
      '4-player squad co-op with crossplay between PC and console',
      'Iconic Stratagem call-ins: 500kg Bombs, Railcannon & Mech Suits',
      'Destructible enemy outposts and live community Galactic War',
    ],
    systemReqs: {
      minimum: {
        os: 'Windows 10',
        processor: 'Intel Core i7-4790K / AMD Ryzen 5 1500X',
        memory: '8 GB RAM',
        graphics: 'NVIDIA GeForce GTX 1050 Ti / AMD Radeon RX 470',
        storage: '100 GB available space',
      },
      recommended: {
        os: 'Windows 10/11',
        processor: 'Intel Core i7-9700K / AMD Ryzen 7 3700X',
        memory: '16 GB RAM',
        graphics: 'NVIDIA GeForce RTX 2060 / AMD Radeon RX 6600XT',
        storage: '100 GB SSD',
      },
    },
    reviews: [
      {
        id: 'hd2-1',
        author: 'SuperEarthPH',
        avatarColor: '#dc2626',
        rating: 5,
        hoursPlayed: 142,
        date: '2026-11-19',
        comment:
          'Calling a 500kg Eagle strike while diving away with friends is peak co-op.',
        verifiedPurchase: true,
      },
    ],
    art: {
      scene: 'orbital-station',
      primary: '#1f0b09',
      secondary: '#421611',
      accent: '#facc15',
      glow: '#ef4444',
    },
    miniGameMode: 'starfighter',
    coverImage:
      'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/553850/850e2f9e5bb15c5706bb9a1edc832f4f782e8be5/header.jpg?t=1793395133',
    screenshots: [
      {
        title: 'Hellpod Drop',
        caption: 'Deploy straight into contested Terminid sectors.',
        variant: 0,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/553850/aed08979e15f54798f287dd8820fb5838476b5fa/ss_aed08979e15f54798f287dd8820fb5838476b5fa.600x338.jpg?t=1793395133',
      },
      {
        title: 'Eagle 500kg Strike',
        caption: 'Clear Automaton fabricators with orbital firepower.',
        variant: 1,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/553850/71ef7c65fcf63ff974ce42150190c0420c66c72b/ss_71ef7c65fcf63ff974ce42150190c0420c66c72b.600x338.jpg?t=1793395133',
      },
      {
        title: 'Pelican Extraction',
        caption: 'Hold the landing pad until the shuttle touches down.',
        variant: 2,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/553850/6c8b61a7c63479b6f526d285af6687a362d5d7ae/ss_6c8b61a7c63479b6f526d285af6687a362d5d7ae.600x338.jpg?t=1793395133',
      },
    ],
  },
  {
    id: 'palworld',
    slug: 'palworld',
    title: 'Palworld',
    tagline: 'Fight, farm, build, and work alongside mysterious creatures called Pals in a vast open world.',
    developer: 'Pocketpair',
    publisher: 'Pocketpair',
    releaseDate: '2024-01-19',
    price: 910.0,
    isFree: false,
    isTopGame: true,
    isSteamPopular: true,
    topRank: 9,
    rating: 4.8,
    reviewCount: 312000,
    activePlayers: '54.1K',
    genres: ['Action', 'RPG', 'Indie'],
    tags: ['Steam Hit', 'Open World', 'Creature Collector', 'Co-op'],
    platforms: ['PC', 'Console'],
    ageRating: 'T (13+)',
    description:
      'Capture over 130 unique Pals to ride, battle, automate factories, and defend your base in solo or 32-player servers.',
    longDescription: [
      'In a harsh world where food is scarce and poachers roam, team up with Pals to survive. Let Pals water crops, generate electricity, and smelt ore—or mount flying Pals to explore sky sanctuaries.',
    ],
    features: [
      '130+ Pals to catch, breed, ride, and assign to base automation',
      'Base building, crafting, and boss tower raids',
      'Solo, 4-player co-op, or up to 32-player dedicated servers',
    ],
    systemReqs: {
      minimum: {
        os: 'Windows 10 or later (64-Bit)',
        processor: 'i5-3570K 3.4 GHz 4 Core',
        memory: '16 GB RAM',
        graphics: 'GeForce GTX 1050 (2GB)',
        storage: '40 GB SSD',
      },
      recommended: {
        os: 'Windows 10 or later (64-Bit)',
        processor: 'i9-9900K 3.6 GHz 8 Core',
        memory: '32 GB RAM',
        graphics: 'GeForce RTX 2070',
        storage: '40 GB SSD',
      },
    },
    reviews: [
      {
        id: 'pw-1',
        author: 'PalTamerPH',
        avatarColor: '#e11d48',
        rating: 5,
        hoursPlayed: 118,
        date: '2026-10-30',
        comment:
          'Addictive base automation and exploration for under ₱1,000!',
        verifiedPurchase: true,
      },
    ],
    art: {
      scene: 'sky-islands',
      primary: '#1b0b12',
      secondary: '#361322',
      accent: '#fda4af',
      glow: '#f59e0b',
    },
    miniGameMode: 'drift-reflex',
    coverImage:
      'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1623730/6912f19c43a95ff5fe514eedd35e68bf12335459/header.jpg?t=1795746183',
    screenshots: [
      {
        title: 'Windswept Hills',
        caption: 'Build your starter base and deploy helpful Pals.',
        variant: 0,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1623730/ss_f81b7c4f20be3b99f76a1415c4cdb9b444c99b97.600x338.jpg?t=1795746183',
      },
      {
        title: 'Syndicate Tower',
        caption: 'Team up against colossal Alpha Pals and faction leaders.',
        variant: 1,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1623730/648ed4266fc18f413292292741304ef648421c55/ss_648ed4266fc18f413292292741304ef648421c55.600x338.jpg?t=1795746183',
      },
      {
        title: 'Automated Camp',
        caption: 'Assign Fire and Electric Pals to power your forge.',
        variant: 2,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1623730/ss_b3cea7c9f04a67d784d4c6a0c157a11d6268b189.600x338.jpg?t=1795746183',
      },
    ],
  },
  {
    id: 'god-of-war',
    slug: 'god-of-war',
    title: 'God of War',
    tagline: 'His vengeance against the Gods of Olympus years behind him, Kratos now lives in the Norse realms.',
    developer: 'Santa Monica Studio',
    publisher: 'PlayStation Publishing LLC',
    releaseDate: '2022-01-14',
    price: 2490.0,
    isFree: false,
    isTopGame: false,
    isSteamPopular: true,
    rating: 4.9,
    reviewCount: 112400,
    activePlayers: '14.8K',
    genres: ['Action', 'RPG'],
    tags: ['Steam Hit', 'Story Rich', 'Mythology', 'Singleplayer'],
    platforms: ['PC', 'Console'],
    ageRating: 'M (17+)',
    description:
      'Wield the Leviathan Axe and guide Atreus across the brutal forests, lakes, and peaks of Midgard.',
    longDescription: [
      'Living as a man outside the shadow of the gods, Kratos must adapt to unfamiliar lands, unexpected threats, and a second chance at being a father.',
      'Experience the single-shot camera, visceral close-quarters axe combat, and ultra-wide PC enhancements.',
    ],
    features: [
      'Tactile Leviathan Axe & Blades of Chaos combat',
      'Critically acclaimed Norse father-and-son narrative',
      'Unlocked framerates, 4K resolution, and NVIDIA DLSS/Reflex',
    ],
    systemReqs: {
      minimum: {
        os: 'Windows 10 64-bit',
        processor: 'Intel i5-2500k / AMD Ryzen 3 1200',
        memory: '8 GB RAM',
        graphics: 'NVIDIA GTX 960 (4 GB) / AMD R9 290X (4 GB)',
        storage: '70 GB available space',
      },
      recommended: {
        os: 'Windows 10/11 64-bit',
        processor: 'Intel i5-6600k / AMD Ryzen 5 2400 G',
        memory: '8 GB RAM',
        graphics: 'NVIDIA GTX 1060 (6 GB) / AMD RX 570 (4 GB)',
        storage: '70 GB SSD',
      },
    },
    reviews: [
      {
        id: 'gow-1',
        author: 'KratosPH',
        avatarColor: '#b91c1c',
        rating: 5,
        hoursPlayed: 44,
        date: '2026-10-16',
        comment:
          'Recalling the Leviathan Axe never stops feeling incredible.',
        verifiedPurchase: true,
      },
    ],
    art: {
      scene: 'frost-fortress',
      primary: '#14090c',
      secondary: '#2e1218',
      accent: '#f87171',
      glow: '#ef4444',
    },
    miniGameMode: 'reactor-core',
    coverImage:
      'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1593500/header.jpg?t=1763059412',
    screenshots: [
      {
        title: 'Lake of Nine',
        caption: 'Row across Midgard beneath the World Serpent.',
        variant: 0,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1593500/ss_6eccc970b5de2943546d93d319be1b5c0618f21b.600x338.jpg?t=1763059412',
      },
      {
        title: 'Leviathan Clash',
        caption: 'Shatter Draugr shields with frost-infused combos.',
        variant: 1,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1593500/ss_f1bff24d3967a21d303d95e11ed892e3d9113057.600x338.jpg?t=1763059412',
      },
      {
        title: 'Alfheim Light',
        caption: 'Journey across realms with Atreus at your side.',
        variant: 2,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1593500/ss_3670ba72c7e3e9c3c3225547ef2c1053504e62b8.600x338.jpg?t=1763059412',
      },
    ],
  },
  {
    id: 'sekiro',
    slug: 'sekiro-shadows-die-twice',
    title: 'Sekiro™: Shadows Die Twice',
    tagline: 'Carve your own clever path to vengeance in FromSoftware’s Game of the Year.',
    developer: 'FromSoftware, Inc.',
    publisher: 'Activision',
    releaseDate: '2019-03-21',
    price: 2999.0,
    isFree: false,
    isTopGame: false,
    isSteamPopular: true,
    rating: 4.9,
    reviewCount: 248600,
    activePlayers: '19.3K',
    genres: ['Action', 'RPG'],
    tags: ['Steam Hit', 'Souls-like', 'Precision Parry', 'Samurai'],
    platforms: ['PC', 'Console'],
    ageRating: 'M (17+)',
    description:
      'As the one-armed wolf in late 1500s Sengoku Japan, clash swords in razor-sharp posture-breaking duels.',
    longDescription: [
      'Explore Sengoku Japan in a brutal period of constant life-and-death conflict as you come face to face with larger-than-life foes in a dark and twisted world.',
      'Unleash an arsenal of deadly prosthetic tools and ninja abilities while blending stealth, vertical traversal, and visceral head-to-head sword deflects.',
    ],
    features: [
      'Unmatched sword-deflection and posture-break combat system',
      'Prosthetic Arm tools including Flame Vent, Shuriken, and Umbrella',
      'GOTY Edition with Boss Rush Gauntlets of Strength',
    ],
    systemReqs: {
      minimum: {
        os: 'Windows 7 64-bit | Windows 8 64-bit | Windows 10 64-bit',
        processor: 'Intel Core i3-2100 | AMD FX-6300',
        memory: '4 GB RAM',
        graphics: 'NVIDIA GeForce GTX 760 | AMD Radeon HD 7950',
        storage: '25 GB available space',
      },
      recommended: {
        os: 'Windows 10/11 64-bit',
        processor: 'Intel Core i5-2500K | AMD Ryzen 5 1400',
        memory: '8 GB RAM',
        graphics: 'NVIDIA GeForce GTX 970 | AMD Radeon RX 570',
        storage: '25 GB SSD',
      },
    },
    reviews: [
      {
        id: 'sek-1',
        author: 'WolfAshina',
        avatarColor: '#dc2626',
        rating: 5,
        hoursPlayed: 96,
        date: '2026-11-04',
        comment:
          'Hesitation is defeat. Best sword-clashing combat ever created.',
        verifiedPurchase: true,
      },
    ],
    art: {
      scene: 'dark-citadel',
      primary: '#1d070a',
      secondary: '#3d1016',
      accent: '#ef4444',
      glow: '#f97316',
    },
    miniGameMode: 'cyber-dodge',
    coverImage:
      'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/814380/header.jpg?t=1762888662',
    screenshots: [
      {
        title: 'Ashina Castle',
        caption: 'Grapple across snow-dusted rooftops above samurai patrols.',
        variant: 0,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/814380/ss_0f7b0f8ed9ffc49aba26f9328caa9a1d59ad60f0.600x338.jpg?t=1762888662',
      },
      {
        title: 'Sword Saint Duel',
        caption: 'Deflect lightning and break enemy posture in silver reeds.',
        variant: 1,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/814380/ss_2685dd844a2a523b6c7ec207d46a538db6a908cd.600x338.jpg?t=1762888662',
      },
      {
        title: 'Fountainhead Palace',
        caption: 'Ascend to the sacred vermilion bridges.',
        variant: 2,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/814380/ss_15f0e9982621aed44900215ad283811af0779b1d.600x338.jpg?t=1762888662',
      },
    ],
  },
  {
    id: 'stardew-valley',
    slug: 'stardew-valley',
    title: 'Stardew Valley',
    tagline: 'You’ve inherited your grandfather’s old farm plot in Stardew Valley—build a new life.',
    developer: 'ConcernedApe',
    publisher: 'ConcernedApe',
    releaseDate: '2016-02-26',
    price: 419.95,
    isFree: false,
    isTopGame: false,
    isSteamPopular: true,
    rating: 4.9,
    reviewCount: 745000,
    activePlayers: '91.4K',
    genres: ['Indie', 'RPG', 'Strategy'],
    tags: ['Steam Hit', 'Farming Sim', 'Co-op', 'Cozy'],
    platforms: ['PC', 'Console'],
    ageRating: 'E10+',
    description:
      'Turn overgrown fields into a thriving homestead, raise animals, mine deep caverns, and befriend Pelican Town.',
    longDescription: [
      'Armed with hand-me-down tools and a few coins, you set out to begin your new life. Can you learn to live off the land and turn these overgrown fields into a thriving home?',
      'Play solo or invite up to 7 friends to share the farm in online co-op.',
    ],
    features: [
      'Deep farming, artisan crafting, fishing, and dungeon mining',
      'Up to 8-player online co-op farm sharing',
      'Includes massive free Update 1.6 content & seasonal festivals',
    ],
    systemReqs: {
      minimum: {
        os: 'Windows Vista or greater',
        processor: '2 Ghz',
        memory: '2 GB RAM',
        graphics: '256 mb video memory, shader model 3.0+',
        storage: '500 MB available space',
      },
      recommended: {
        os: 'Windows 10/11',
        processor: 'Dual Core 2.4 GHz',
        memory: '4 GB RAM',
        graphics: '512 mb video memory',
        storage: '1 GB available space',
      },
    },
    reviews: [
      {
        id: 'sdv-1',
        author: 'PelicanFarmer',
        avatarColor: '#e11d48',
        rating: 5,
        hoursPlayed: 310,
        date: '2026-11-15',
        comment:
          'Overwhelmingly positive for a reason. Pure comfort and replayability.',
        verifiedPurchase: true,
      },
    ],
    art: {
      scene: 'sky-islands',
      primary: '#1d0d10',
      secondary: '#3b181f',
      accent: '#fda4af',
      glow: '#f59e0b',
    },
    miniGameMode: 'drift-reflex',
    coverImage:
      'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/413150/header.jpg?t=1786554168',
    screenshots: [
      {
        title: 'Pelican Homestead',
        caption: 'Design automated sprinkler crops and cozy barns.',
        variant: 0,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/413150/ss_b887651a93b0525739049eb4194f633de2df75be.600x338.jpg?t=1786554168',
      },
      {
        title: 'Moonlight Jellies',
        caption: 'Celebrate seasonal festivals with the townsfolk.',
        variant: 1,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/413150/ss_9ac899fe2cda15d48b0549bba77ef8c4a090a71c.600x338.jpg?t=1786554168',
      },
      {
        title: 'Skull Cavern Run',
        caption: 'Hunt Iridium ore deep beneath the Calico Desert.',
        variant: 2,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/413150/ss_4fa0866709ede3753fdf2745349b528d5e8c4054.600x338.jpg?t=1786554168',
      },
    ],
  },
  {
    id: 'phasmophobia',
    slug: 'phasmophobia',
    title: 'Phasmophobia',
    tagline: 'A 4-player online co-op psychological horror where you and your team investigate haunted locations.',
    developer: 'Kinetic Games',
    publisher: 'Kinetic Games',
    releaseDate: '2020-09-18',
    price: 495.0,
    isFree: false,
    isTopGame: false,
    isSteamPopular: true,
    rating: 4.8,
    reviewCount: 598000,
    activePlayers: '34.6K',
    genres: ['Horror', 'Indie'],
    tags: ['Steam Hit', 'Co-op Horror', 'Voice Recognition', 'Investigation'],
    platforms: ['PC', 'Console'],
    ageRating: 'T (13+)',
    description:
      'Use EMF readers, Spirit Boxes, and thermal cameras to identify 24 unique ghost types before they hunt you down.',
    longDescription: [
      'Paranormal activity is on the rise and it is up to you and your team to use all the ghost-hunting equipment at your disposal in order to gather as much evidence as you can.',
      'Speak directly to ghosts via full voice recognition—and stay dead silent in closets when the lights begin to flicker.',
    ],
    features: [
      '4-player co-op paranormal investigation with proximity voice chat',
      '24 distinct ghost behaviors and multi-tier investigation gear',
      'Supports both standard desktop play and full VR',
    ],
    systemReqs: {
      minimum: {
        os: 'Windows 10 64Bit',
        processor: 'Intel Core i5-4590 / AMD Ryzen 5 2600',
        memory: '8 GB RAM',
        graphics: 'NVIDIA GTX 970 / AMD Radeon R9 390',
        storage: '21 GB available space',
      },
      recommended: {
        os: 'Windows 10/11 64Bit',
        processor: 'Intel Core i5-10600 / AMD Ryzen 5 3600',
        memory: '8 GB RAM',
        graphics: 'NVIDIA RTX 2060 / AMD Radeon RX 5700',
        storage: '21 GB SSD',
      },
    },
    reviews: [
      {
        id: 'phas-1',
        author: 'GhostBusterPH',
        avatarColor: '#991b1b',
        rating: 5,
        hoursPlayed: 84,
        date: '2026-11-01',
        comment:
          'Screaming with friends when the front door locks during a hunt never gets old.',
        verifiedPurchase: true,
      },
    ],
    art: {
      scene: 'abyssal-trench',
      primary: '#140608',
      secondary: '#2b0b10',
      accent: '#f43f5e',
      glow: '#dc2626',
    },
    miniGameMode: 'cyber-dodge',
    coverImage:
      'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/739630/8fc6642a091321343695b2273f8f7137c5d26483/header_alt_assets_14.jpg?t=1795522435',
    screenshots: [
      {
        title: 'Tanglewood Drive',
        caption: 'Sweep the hallway with EMF Level 5 and UV flashlights.',
        variant: 0,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/739630/59dae9ceff1db372fe9b0f7f19c0e8bddce11c46/ss_59dae9ceff1db372fe9b0f7f19c0e8bddce11c46.600x338.jpg?t=1795522435',
      },
      {
        title: 'Truck Command',
        caption: 'Monitor sanity levels and D.O.T.S. projector cameras.',
        variant: 1,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/739630/13efc45400ff83e575bd54ebba14ac376000f0ff/ss_13efc45400ff83e575bd54ebba14ac376000f0ff.600x338.jpg?t=1795522435',
      },
      {
        title: 'Sunny Meadows Hunt',
        caption: 'Hide when the flashlight flickers and the spirit closes in.',
        variant: 2,
        imageUrl:
          'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/739630/721f4bad5bf1e14a3ed15a4e93949916d4e3afcc/ss_721f4bad5bf1e14a3ed15a4e93949916d4e3afcc.600x338.jpg?t=1795522435',
      },
    ],
  },
];
