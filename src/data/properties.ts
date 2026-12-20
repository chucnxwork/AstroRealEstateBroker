export type Property = {
  slug: string;
  name: string;
  address: string;
  city: string;
  price: string;
  numericPrice: number;
  status: "For Sale" | "Pending" | "For Rent";
  beds: number;
  baths: number;
  sqft: string;
  image: string;
  imageAlt: string;
  description: string;
  type: string;
};

export const properties: Property[] = [
  {
    slug: "cedar-courtyard-home",
    name: "Cedar Courtyard Home",
    address: "1826 Cedar Street",
    city: "Pacific Heights, San Francisco",
    price: "$2,850,000",
    numericPrice: 2850000,
    status: "For Sale",
    beds: 4,
    baths: 3,
    sqft: "2,860",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Sunlit living room opening onto a leafy courtyard",
    description:
      "A quiet urban retreat shaped around a private garden. Warm cedar, generous natural light, and thoughtful details make this Pacific Heights home feel both considered and lived in.",
    type: "Single-family home",
  },
  {
    slug: "skyline-penthouse",
    name: "Skyline Penthouse",
    address: "1100 Sacramento Street",
    city: "Nob Hill, San Francisco",
    price: "$4,250,000",
    numericPrice: 4250000,
    status: "For Sale",
    beds: 3,
    baths: 3,
    sqft: "2,420",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Modern penthouse living room with expansive city views",
    description:
      "An elevated city home with quiet, expansive outlooks and carefully selected natural materials. The open living spaces are made for unhurried mornings and evenings above the city.",
    type: "Condominium",
  },
  {
    slug: "elmwood-craftsman",
    name: "Elmwood Craftsman",
    address: "2741 Hillegass Avenue",
    city: "Elmwood, Berkeley",
    price: "$1,695,000",
    numericPrice: 1695000,
    status: "Pending",
    beds: 4,
    baths: 2,
    sqft: "2,140",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Craftsman home with a warm, calm interior",
    description:
      "A welcoming Berkeley classic with original character, generous rooms, and a garden that brings the outdoors into everyday life.",
    type: "Single-family home",
  },
  {
    slug: "presidio-coastal-estate",
    name: "Presidio Coastal Estate",
    address: "45 Sea Cliff Avenue",
    city: "Sea Cliff, San Francisco",
    price: "$6,400,000",
    numericPrice: 6400000,
    status: "For Sale",
    beds: 5,
    baths: 4,
    sqft: "4,180",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Coastal home with a quiet modern interior",
    description:
      "A thoughtful coastal residence with room to gather, quiet corners to retreat, and the Pacific just beyond the neighborhood streets.",
    type: "Estate",
  },
  {
    slug: "soma-timber-loft",
    name: "SoMa Timber Loft",
    address: "88 Townsend Street",
    city: "South Beach, San Francisco",
    price: "$5,400 /mo",
    numericPrice: 5400,
    status: "For Rent",
    beds: 2,
    baths: 2,
    sqft: "1,380",
    image:
      "https://images.unsplash.com/photo-1600210491369-e753d80a41f3?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Industrial loft with timber details and soft furnishings",
    description:
      "A light-filled loft pairing exposed timber with calm, contemporary finishes in the heart of South Beach.",
    type: "Loft",
  },
  {
    slug: "redwood-pavilion",
    name: "Redwood Pavilion",
    address: "12 Summit Avenue",
    city: "Mill Valley, Marin",
    price: "$2,150,000",
    numericPrice: 2150000,
    status: "For Sale",
    beds: 3,
    baths: 2,
    sqft: "2,060",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Contemporary pavilion home surrounded by greenery",
    description:
      "A low-key retreat among the redwoods, with a pavilion-like layout that makes the most of its peaceful setting and changing natural light.",
    type: "Single-family home",
  },
];
