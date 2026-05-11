export interface Post {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  image: string;
  rating: number;
  inStock: boolean;
  longDescription: string;
}

export const posts: Post[] = [
  {
    id: "1",
    title: "Wireless Headphones Pro",
    description: "High-quality wireless headphones with noise cancellation",
    price: 199.99,
    category: "Electronics",
    image: "🎧",
    rating: 4.8,
    inStock: true,
    longDescription:
      "Experience premium audio quality with our Wireless Headphones Pro. Features active noise cancellation, 30-hour battery life, and premium comfort for all-day wear. Perfect for music lovers and professionals.",
  },
  {
    id: "2",
    title: "Smart Watch Ultra",
    description: "Advanced fitness tracking and health monitoring",
    price: 299.99,
    category: "Wearables",
    image: "⌚",
    rating: 4.6,
    inStock: true,
    longDescription:
      "Stay connected and healthy with Smart Watch Ultra. Monitor your heart rate, sleep patterns, and daily activities. Get notifications, control music, and track your workouts all from your wrist.",
  },
  {
    id: "3",
    title: "USB-C Cable 2m",
    description: "Fast charging and data transfer cable",
    price: 19.99,
    category: "Accessories",
    image: "🔌",
    rating: 4.4,
    inStock: true,
    longDescription:
      "Reliable USB-C cable for fast charging and data transfer. 2 meters long with durable nylon braiding. Compatible with all USB-C devices. Supports up to 100W power delivery.",
  },
  {
    id: "4",
    title: "Wireless Charger Stand",
    description: "Fast wireless charging for multiple devices",
    price: 49.99,
    category: "Accessories",
    image: "⚡",
    rating: 4.5,
    inStock: true,
    longDescription:
      "Charge multiple devices simultaneously with our Wireless Charger Stand. Features 15W fast charging, LED indicator, and sleek modern design. Compatible with all Qi-enabled devices.",
  },
  {
    id: "5",
    title: "Portable SSD 1TB",
    description: "Ultra-fast portable storage solution",
    price: 149.99,
    category: "Storage",
    image: "💾",
    rating: 4.7,
    inStock: true,
    longDescription:
      "Store all your important files with our Portable SSD 1TB. Read speeds up to 1050MB/s, USB 3.1 interface, and rugged design. Perfect for creators and professionals on the go.",
  },
  {
    id: "6",
    title: "4K Webcam",
    description: "Professional-grade webcam with auto-focus",
    price: 129.99,
    category: "Electronics",
    image: "📹",
    rating: 4.3,
    inStock: false,
    longDescription:
      "Upgrade your video calls with our 4K Webcam. Features automatic focus, wide-angle lens, and built-in microphone. Perfect for streaming, video conferencing, and content creation.",
  },
  {
    id: "7",
    title: "Mechanical Keyboard RGB",
    description: "Professional RGB mechanical keyboard",
    price: 169.99,
    category: "Electronics",
    image: "⌨️",
    rating: 4.9,
    inStock: true,
    longDescription:
      "Type with precision on our Mechanical Keyboard RGB. Features customizable RGB lighting, mechanical switches, and programmable keys. Ideal for gaming, coding, and professional work.",
  },
  {
    id: "8",
    title: "Laptop Stand",
    description: "Adjustable ergonomic laptop stand",
    price: 39.99,
    category: "Accessories",
    image: "🖥️",
    rating: 4.5,
    inStock: true,
    longDescription:
      "Improve your posture and workspace with our Adjustable Laptop Stand. Supports laptops up to 17 inches, aluminum construction, and easy height adjustment for optimal comfort.",
  },
  {
    id: "9",
    title: "USB Hub 7-Port",
    description: "Multi-port USB hub for connectivity",
    price: 34.99,
    category: "Accessories",
    image: "🔗",
    rating: 4.4,
    inStock: true,
    longDescription:
      "Expand your connectivity with our 7-Port USB Hub. Features fast data transfer, individual switch for each port, and compact design. Perfect for connecting multiple peripherals.",
  },
  {
    id: "10",
    title: "Desk Lamp LED",
    description: "Smart LED desk lamp with adjustable brightness",
    price: 59.99,
    category: "Home",
    image: "💡",
    rating: 4.6,
    inStock: true,
    longDescription:
      "Light up your workspace with our Smart LED Desk Lamp. Features adjustable brightness, color temperature control, and touch controls. Energy-efficient and long-lasting.",
  },
  {
    id: "11",
    title: "Phone Mount",
    description: "Universal phone mount for any device",
    price: 24.99,
    category: "Accessories",
    image: "📱",
    rating: 4.5,
    inStock: true,
    longDescription:
      "Mount your phone safely anywhere with our Universal Phone Mount. Works with phones of any size, 360-degree rotation, and strong grip. Perfect for car, desk, or travel.",
  },
  {
    id: "12",
    title: "External Hard Drive 2TB",
    description: "Reliable external backup storage",
    price: 79.99,
    category: "Storage",
    image: "💿",
    rating: 4.4,
    inStock: true,
    longDescription:
      "Backup and store your data with our External Hard Drive 2TB. Fast USB 3.0 transfer, compact design, and reliable performance. Compatible with Windows and Mac.",
  },
];

export function getPostById(id: string): Post | undefined {
  return posts.find((post) => post.id === id);
}

export function getCategories(): string[] {
  const categories = new Set(posts.map((post) => post.category));
  return Array.from(categories).sort();
}

export function filterPosts(
  category?: string,
  searchTerm?: string,
  inStockOnly?: boolean
): Post[] {
  return posts.filter((post) => {
    if (category && post.category !== category) return false;
    if (
      searchTerm &&
      !post.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
      !post.description.toLowerCase().includes(searchTerm.toLowerCase())
    )
      return false;
    if (inStockOnly && !post.inStock) return false;
    return true;
  });
}
