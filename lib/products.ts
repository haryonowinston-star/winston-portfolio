export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  oz: number;
  colors: string[];
  image: string;
  badge?: string;
  features: string[];
}

export const products: Product[] = [
  {
    id: "vssl-classic-20",
    name: "VSSL Classic",
    tagline: "20oz · The Daily Essential",
    price: 49,
    oz: 20,
    colors: ["Matte Black", "Obsidian", "Slate"],
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80",
    badge: "Best Seller",
    features: ["48hr cold", "12hr hot", "Leakproof lid"],
  },
  {
    id: "vssl-pro-32",
    name: "VSSL Pro",
    tagline: "32oz · The Powerhouse",
    price: 69,
    oz: 32,
    colors: ["Obsidian", "Arctic", "Bronze"],
    image: "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=800&q=80",
    badge: "New",
    features: ["72hr cold", "24hr hot", "Wide mouth"],
  },
  {
    id: "vssl-mini-12",
    name: "VSSL Mini",
    tagline: "12oz · The Pocket Companion",
    price: 39,
    oz: 12,
    colors: ["Slate", "Rose", "Forest"],
    image: "https://images.unsplash.com/photo-1580927752452-89d86da3fa0a?auto=format&fit=crop&w=800&q=80",
    features: ["24hr cold", "8hr hot", "Compact form"],
  },
  {
    id: "vssl-limited-midnight",
    name: "VSSL Limited",
    tagline: "20oz · Midnight Aurora",
    price: 89,
    oz: 20,
    colors: ["Midnight Aurora"],
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=800&q=80",
    badge: "Limited",
    features: ["48hr cold", "Numbered edition", "Velvet pouch"],
  },
  {
    id: "vssl-travel-28",
    name: "VSSL Travel",
    tagline: "28oz · The Journeyman",
    price: 59,
    oz: 28,
    colors: ["Desert", "Steel", "Onyx"],
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
    features: ["60hr cold", "Handle grip", "Car-cup ready"],
  },
  {
    id: "vssl-executive-24",
    name: "VSSL Executive",
    tagline: "24oz · The Statement",
    price: 79,
    oz: 24,
    colors: ["Brushed Gold", "Platinum", "Noir"],
    image: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?auto=format&fit=crop&w=800&q=80",
    badge: "Premium",
    features: ["48hr cold", "Brushed finish", "Slim profile"],
  },
];
