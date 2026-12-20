export type JournalContentFile =
  | "what-buyers-look-for-in-a-home-that-lasts"
  | "a-steadier-way-to-read-the-spring-market"
  | "the-enduring-appeal-of-a-well-made-home"
  | "a-locals-guide-to-the-east-bay";

export type JournalArticle = {
  slug: string;
  category: string;
  title: string;
  date: string;
  image: string;
  alt: string;
  excerpt: string;
  readTime: string;
  contentFile: JournalContentFile;
};

export const featuredStory: JournalArticle = {
  slug: "what-buyers-look-for-in-a-home-that-lasts",
  category: "MARKET NOTES",
  title: "What buyers are looking for in a home that lasts",
  date: "May 29, 2025",
  image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1500&q=85",
  alt: "Sunlit home with warm architectural details",
  excerpt: "The most meaningful details aren’t always the ones that show up in a listing. A few observations from our recent conversations around the Bay.",
  readTime: "5 minute read",
  contentFile: "what-buyers-look-for-in-a-home-that-lasts",
};

export const stories: JournalArticle[] = [
  {
    slug: "a-steadier-way-to-read-the-spring-market",
    category: "MARKET NOTES",
    title: "A steadier way to read the spring market",
    date: "May 16, 2025",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85",
    alt: "Bright residential interior with natural finishes",
    excerpt: "A grounded look at the signals that matter when the spring market starts to move.",
    readTime: "4 minute read",
    contentFile: "a-steadier-way-to-read-the-spring-market",
  },
  {
    slug: "the-enduring-appeal-of-a-well-made-home",
    category: "ARCHITECTURE",
    title: "The enduring appeal of a well-made home",
    date: "April 28, 2025",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85",
    alt: "Carefully designed living room with wood details",
    excerpt: "Why considered proportions, honest materials, and useful details continue to feel right.",
    readTime: "4 minute read",
    contentFile: "the-enduring-appeal-of-a-well-made-home",
  },
  {
    slug: "a-locals-guide-to-the-east-bay",
    category: "NEIGHBORHOODS",
    title: "A local’s guide to the East Bay",
    date: "April 02, 2025",
    image: "https://images.unsplash.com/photo-1600210491369-e753d80a41f3?auto=format&fit=crop&w=900&q=85",
    alt: "Comfortable modern home with views to the outdoors",
    excerpt: "A neighborhood-first way to explore the East Bay and find the everyday rhythm that suits you.",
    readTime: "5 minute read",
    contentFile: "a-locals-guide-to-the-east-bay",
  },
];
