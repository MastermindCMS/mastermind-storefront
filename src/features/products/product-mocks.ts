import type { Product } from "@/features/products/product-types";

export const featuredProducts: Product[] = [
  {
    id: "smart-light-1",
    slug: "aurora-smart-light",
    title: "Aurora Smart Light",
    description: "Adaptive ambient lamp with scene presets for work, reading and night mode.",
    price: "€89",
    badge: "New arrival",
    category: "Smart Home",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "audio-2",
    slug: "pulse-studio-headphones",
    title: "Pulse Studio Headphones",
    description: "Wireless over-ear headphones with soft isolation and long battery life.",
    price: "€149",
    badge: "Best seller",
    category: "Audio",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "desk-3",
    slug: "frame-standing-desk",
    title: "Frame Standing Desk",
    description: "Minimal desk setup base for compact home offices and clean workstation layouts.",
    price: "€399",
    badge: "Template",
    category: "Furniture",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "wearable-4",
    slug: "north-fitness-watch",
    title: "North Fitness Watch",
    description: "A simple training companion with sleep insights, goals and water resistance.",
    price: "€119",
    badge: "Popular",
    category: "Wearables",
    image:
      "https://images.unsplash.com/photo-1544117519-31a4b719223d?auto=format&fit=crop&w=900&q=80",
  },
];
