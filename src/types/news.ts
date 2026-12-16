export type CategorySlug =
  | "all"
  | "world"
  | "technology"
  | "business"
  | "science"
  | "culture"
  | "climate"
  | "design";

export interface CategoryMeta {
  slug: CategorySlug;
  label: string;
  description: string;
  accentLabel?: string;
}

export interface Author {
  id: string;
  name: string;
  role: string;
  beat: string;
  avatarUrl: string;
  initials: string;
  verified: boolean;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: Exclude<CategorySlug, "all">;
  kicker?: string;
  badge?: "Breaking" | "Exclusive" | "Editor's Pick" | "Analysis";
  authorId: string;
  publishedAt: string; // ISO string
  readingTimeMinutes: number;
  imageUrl: string;
  imageAlt: string;
  imageCaption?: string;
  isHero?: boolean;
  isFeatured?: boolean;
  trendingRank?: number; // 1..5 for Most Read widget
  readCount: number;
  tags: string[];
  pullQuote: string;
  keyTakeaways?: string[];
  poll?: {
    question: string;
    options: Array<{ id: string; label: string; votes: number }>;
  };
  sections?: Array<{
    heading: string;
    paragraphs: string[];
  }>;
  bodyParagraphs: string[];
}

export interface BreakingAlert {
  id: string;
  label: "BREAKING" | "LIVE" | "DEVELOPING";
  headline: string;
  timeAgo: string;
  slug: string;
}

export interface TrendingTopic {
  id: string;
  label: string;
  category: Exclude<CategorySlug, "all">;
  storyCount: number;
  velocity: string;
}
