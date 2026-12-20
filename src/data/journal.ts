export type JournalArticle = {
  slug: string;
  category: string;
  title: string;
  date: string;
  image: string;
  alt: string;
  excerpt: string;
  readTime: string;
  content: string[];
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
  content: [
    "A home that lasts is about more than a finish or a floor plan. In conversations with buyers around the Bay Area, we hear a consistent interest in places that feel comfortable today and adaptable for whatever comes next.",
    "Natural light, useful storage, and a layout that makes everyday routines easier tend to matter more over time than a dramatic first impression. Thoughtful materials also earn their place: the details that wear well and can be maintained are often the ones people appreciate most.",
    "Location is part of that long view. Buyers are weighing the character of a neighborhood, access to the places they go every week, and the way a home connects them to its surroundings.",
    "There is no single checklist for a lasting home. The best starting point is understanding what matters in your own life, then looking past the staging to see how a place might support it."
  ],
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
    content: [
      "Spring brings more activity to the Bay Area housing market, but a busier season does not make every headline useful. A steadier read starts with the homes and neighborhoods that are most relevant to your plans.",
      "Pay attention to how long comparable homes take to sell, how asking prices relate to recent closed sales, and whether a property has had meaningful changes in price or terms. Those details provide more context than a single market-wide number.",
      "It also helps to be clear about your own timing and priorities before touring. A thoughtful plan makes it easier to recognize a good fit without feeling pushed to react to every new listing.",
      "Markets shift from block to block. Local context and a measured approach can help turn seasonal noise into information you can actually use."
    ],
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
    content: [
      "A well-made home rarely depends on a single showpiece. Its appeal often comes from the way the rooms relate to one another, how daylight moves through the space, and whether the details feel natural to use.",
      "Materials with texture and character can make a home feel welcoming without demanding attention. Wood, stone, and carefully chosen hardware tend to age with the house when they are selected and maintained with care.",
      "Good design is practical, too. Comfortable circulation, storage where it is needed, and rooms that can serve more than one purpose help a home adapt as daily life changes.",
      "These qualities are easy to overlook in a quick tour. Taking time to notice how a home works—not only how it photographs—can reveal what makes its design endure."
    ],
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
    content: [
      "The East Bay is not one place with one pace. From lively commercial streets to quieter residential pockets, each neighborhood has its own rhythm and a different relationship to parks, transit, and local shops.",
      "Start with an ordinary day. Think about your commute, where you like to walk, and the places you visit regularly. Trying those routines in a few neighborhoods can tell you more than a quick drive-through.",
      "Housing styles and settings vary just as much. You might find a classic craftsman near a neighborhood corridor, a hillside home with expansive views, or a more compact place close to transit and cafes.",
      "The right fit comes down to how a neighborhood feels in the context of your life. Give yourself room to explore, ask local questions, and compare the practical details alongside the atmosphere."
    ],
  },
];
