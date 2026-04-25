export const categories = [
  "All Work",
  "Logo Design",
  "Poster Design",
  "Flyer Design",
  "Flex Banner",
  "Visiting Card",
  "Packaging",
  "Amazon Listing",
  "Brochure",
  "Catalogue",
  "Letterhead",
  "PPT Design",
  "Video Editing",
] as const;

export type Category = Exclude<(typeof categories)[number], "All Work">;

export type Work = {
  id: string;
  title: string;
  category: Category;
  image: string;
  // gradient seeds
  from: string;
  to: string;
  accent?: string;
};

// Curated palette of tasteful gradients - feels like real cover art.
const palettes: Array<Pick<Work, "from" | "to" | "accent">> = [
  { from: "#1a1a1a", to: "#3a2c12", accent: "#c9a84c" },
  { from: "#0d0d0d", to: "#2a1a1a", accent: "#f0d78c" },
  { from: "#2a1f0a", to: "#0d0d0d", accent: "#c9a84c" },
  { from: "#1a1a2e", to: "#0d0d0d", accent: "#f0d78c" },
  { from: "#3a2c12", to: "#1a1a1a", accent: "#c9a84c" },
  { from: "#0d0d0d", to: "#1a1a1a", accent: "#c9a84c" },
  { from: "#2c1810", to: "#0d0d0d", accent: "#e8b34a" },
  { from: "#1a1a1a", to: "#2a2010", accent: "#f0d78c" },
];

const titles: Record<Category, string[]> = {
  "Logo Design": ["Aurum Mark", "Lumen Identity", "Noir Monogram", "Halcyon Crest"],
  "Poster Design": ["Type Studies", "Festival Series", "Concert Poster", "Cinema Tribute"],
  "Flyer Design": ["Launch Flyer", "Promo Drop", "Event A5", "Sale Insert"],
  "Flex Banner": ["Storefront Flex", "Outdoor Banner", "Stage Backdrop"],
  "Visiting Card": ["Maison Noir Card", "Atelier Card", "Foil Stamp"],
  "Packaging": ["Coffee Pouch", "Skincare Box", "Spice Tin", "Tea Carton"],
  "Amazon Listing": ["A+ Listing - Audio", "A+ Listing - Skin", "Storefront"],
  "Brochure": ["Trifold Brochure", "Bifold Profile", "Service Deck"],
  "Catalogue": ["Furniture Catalogue", "Apparel Catalogue", "Lookbook"],
  "Letterhead": ["Studio Letterhead", "Law Firm Suite"],
  "PPT Design": ["Pitch Deck - SaaS", "Investor Deck", "Brand Deck"],
  "Video Editing": ["Reel Cut", "Promo Edit", "Podcast Edit"],
};

const imagesByCategory: Record<Category, string[]> = {
  "Logo Design": [
    "/works/logo-design-1.jpg",
    "/works/logo-design-2.jpg",
    "/works/logo-design-3.jpg",
    "/works/logo-design-4.jpg",
  ],
  "Poster Design": [
    "/works/poster-design-1.jpg",
    "/works/poster-design-2.jpg",
    "/works/poster-design-3.jpg",
    "/works/poster-design-4.jpg",
  ],
  "Flyer Design": [
    "/works/flyer-design-1.jpg",
    "/works/flyer-design-2.jpg",
    "/works/flyer-design-3.jpg",
    "/works/flyer-design-4.jpg",
  ],
  "Flex Banner": [
    "/works/flex-banner-1.jpg",
    "/works/flex-banner-2.jpg",
    "/works/flex-banner-3.jpg",
  ],
  "Visiting Card": [
    "/works/visiting-card-1.jpg",
    "/works/visiting-card-2.jpg",
    "/works/visiting-card-3.jpg",
  ],
  Packaging: [
    "/works/packaging-1.jpg",
    "/works/packaging-2.jpg",
    "/works/packaging-3.jpg",
    "/works/packaging-4.jpg",
  ],
  "Amazon Listing": [
    "/works/amazon-listing-1.jpg",
    "/works/amazon-listing-2.jpg",
    "/works/amazon-listing-3.jpg",
  ],
  Brochure: [
    "/works/brochure-1.jpg",
    "/works/brochure-2.jpg",
    "/works/brochure-3.jpg",
  ],
  Catalogue: [
    "/works/catalogue-1.jpg",
    "/works/catalogue-2.jpg",
    "/works/catalogue-3.jpg",
  ],
  Letterhead: [
    "/works/letterhead-1.jpg",
    "/works/letterhead-2.jpg",
  ],
  "PPT Design": [
    "/works/ppt-design-1.jpg",
    "/works/ppt-design-2.jpg",
    "/works/ppt-design-3.jpg",
  ],
  "Video Editing": [
    "/works/video-editing-1.jpg",
    "/works/video-editing-2.jpg",
    "/works/video-editing-3.jpg",
  ],
};

export const allWorks = (Object.keys(titles) as Category[]).flatMap((cat, categoryIndex) =>
  titles[cat].map((title, itemIndex) => ({
    id: `${cat}-${itemIndex}`,
    title,
    category: cat,
    image: imagesByCategory[cat][itemIndex],
    ...palettes[(categoryIndex + itemIndex) % palettes.length],
  }))
);
