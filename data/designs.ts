export interface DesignItem {
  id: string;
  title: string;
  category: string;
  year: string;
  description: string;
  image: string;
  liveUrl: string;
  badge?: string;
}

export const designs: DesignItem[] = [
  {
    id: "apex-vouchers",
    title: "Apex Vouchers",
    category: "Ecommerce & Fintech",
    year: "2026",
    description:
      "High-trust certification voucher storefront featuring Pearson partner verification, floating exam savings cards, and conversion-focused checkout hierarchy.",
    image: "/images/projects/apex-vouchers.webp",
    liveUrl: "https://apexvouchers.com/",
  },
  {
    id: "eternal-sips",
    title: "Eternal Sips",
    category: "Food & Beverage",
    year: "2026",
    description:
      "Botanical sage-green storefront and editorial brand identity for Cardiff's cold-pressed juice and superfood harvest bowl brand.",
    image: "/images/designs/eternal-sips.webp",
    liveUrl: "https://eternalsips.com/",
  },
  {
    id: "rangrezz-boutique",
    title: "Rangrezz Boutique",
    category: "Fashion & Couture",
    year: "2026",
    description:
      "Regal crimson and warm gold ethnic couture storefront with heritage arch motifs, multi-collection navigation, and bespoke bridal styling flows.",
    image: "/images/designs/rangrezz-boutique.webp",
    liveUrl: "https://rangrezzboutique.com/",
  },
  {
    id: "techverse-ct-university",
    title: "Techverse CT University",
    category: "Event & Community UI",
    year: "2025",
    description:
      "Cyberpunk grid aesthetic with electric cyan and purple highlights crafted for CT University's flagship student engineering community and CodeCrafter hackathon.",
    image: "/images/projects/techverse-ct-university.webp",
    liveUrl: "https://techverse.ctuniversity.in/",
  },
  {
    id: "indore-plants",
    title: "IndorePlants",
    category: "D2C Landing Page",
    year: "2026",
    description:
      "Nature-inspired e-commerce landing page crafted with Tailwind CSS, featuring botanical showcase layouts, customer review carousels, and organic plant storytelling.",
    image: "/images/designs/indore-plants.png",
    liveUrl: "https://plant-website-ivory.vercel.app/",
    badge: "Open Source",
  },
];
