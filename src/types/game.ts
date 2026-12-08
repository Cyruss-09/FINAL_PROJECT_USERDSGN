export type Genre =
  | 'Action'
  | 'RPG'
  | 'Sci-Fi'
  | 'Racing'
  | 'Strategy'
  | 'Horror'
  | 'Indie';

export type Platform = 'PC' | 'Console' | 'Cloud Play';

export type SceneKind =
  | 'cyber-city'
  | 'orbital-station'
  | 'dark-citadel'
  | 'neon-circuit'
  | 'abyssal-trench'
  | 'pixel-dungeon'
  | 'desert-ops'
  | 'void-horizon'
  | 'mech-arena'
  | 'sky-islands'
  | 'chrono-rift'
  | 'frost-fortress';

export type MiniGameMode = 'starfighter' | 'cyber-dodge' | 'reactor-core' | 'drift-reflex';

export interface SystemSpec {
  os: string;
  processor: string;
  memory: string;
  graphics: string;
  storage: string;
}

export interface GameReview {
  id: string;
  author: string;
  avatarColor: string;
  rating: number;
  hoursPlayed: number;
  date: string;
  comment: string;
  verifiedPurchase: boolean;
}

export interface Game {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  developer: string;
  publisher: string;
  releaseDate: string;
  price: number; // 0 if free
  originalPrice?: number; // for sale display
  isFree: boolean;
  isTopGame: boolean;
  isSteamPopular?: boolean;
  topRank?: number;
  isFeatured?: boolean;
  rating: number;
  reviewCount: number;
  activePlayers: string;
  genres: Genre[];
  tags: string[];
  platforms: Platform[];
  ageRating: string;
  description: string;
  longDescription: string[];
  features: string[];
  systemReqs: {
    minimum: SystemSpec;
    recommended: SystemSpec;
  };
  reviews: GameReview[];
  art: {
    scene: SceneKind;
    primary: string;
    secondary: string;
    accent: string;
    glow: string;
  };
  miniGameMode: MiniGameMode;
  coverImage: string;
  screenshots: {
    title: string;
    caption: string;
    variant: 0 | 1 | 2;
    imageUrl: string;
  }[];
}

export type PaymentMethod = 'card' | 'ewallet' | 'wallet';

export interface PurchaseReceipt {
  id: string;
  gameId: string;
  gameTitle: string;
  amount: number;
  method: PaymentMethod;
  purchasedAt: string;
  licenseKey: string;
}

export type PriceFilter = 'all' | 'free' | 'paid' | 'owned';

export type SortOption =
  | 'featured'
  | 'rating-desc'
  | 'price-asc'
  | 'price-desc'
  | 'newest';

export interface UserAccount {
  id: string;
  username: string;
  email: string;
}

export type ActivePage =
  | 'home'
  | 'browse'
  | 'details'
  | 'library'
  | 'wishlist'
  | 'login';
