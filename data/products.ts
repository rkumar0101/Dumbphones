export type Product = {
  id: string;
  name: string;
  slug: string;
  price: string;
  originalPrice?: string;
  image: string;
  gallery: string[];
  tag: string;
  bestFor: string[];
  summary: string;
  useCases: string[];
  apps: {
    whatsapp: boolean;
    upi: boolean;
    maps: boolean;
    playStore: boolean;
    noCamera: boolean;
  };
  specs: {
    display: string;
    form: string;
    ram: string;
    storage: string;
    battery: string;
  };
  trust: string[];
  tone: "graphite" | "silver" | "crimson" | "forest" | "blue" | "amber";
};

export const useCaseFilters = [
  "All",
  "Students",
  "Parents",
  "UPI + Maps",
  "No Camera",
  "Compact Android",
  "Premium"
];

export const products: Product[] = [
  {
    id: "qin-f22-pro",
    name: "Qin F22 Pro",
    slug: "qin-f22-pro",
    price: "INR 18,799",
    originalPrice: "INR 24,599",
    image:
      "https://dumbphones.co.in/wp-content/uploads/2025/05/WhatsApp-Image-2025-05-30-at-5.18.58-PM-1-300x300.jpeg",
    gallery: [
      "https://dumbphones.co.in/wp-content/uploads/2025/05/WhatsApp-Image-2025-05-30-at-5.18.58-PM.jpeg",
      "https://dumbphones.co.in/wp-content/uploads/2025/05/WhatsApp-Image-2025-05-30-at-5.18.59-PM.jpeg"
    ],
    tag: "Best overall",
    bestFor: ["UPI + Maps", "Students", "Parents"],
    summary: "The safest first recommendation for buyers who need keypad Android with daily apps.",
    useCases: ["Digital detox", "WhatsApp family phone", "UPI and maps backup"],
    apps: { whatsapp: true, upi: true, maps: true, playStore: true, noCamera: false },
    specs: {
      display: "3.5 inch touch + keypad",
      form: "Keypad Android",
      ram: "6GB",
      storage: "64GB",
      battery: "Daily use"
    },
    trust: ["Original unit", "Live video demo", "COD eligible"],
    tone: "graphite"
  },
  {
    id: "qin-f21-pro",
    name: "Qin F21 Pro",
    slug: "qin-f21-pro",
    price: "INR 15,599",
    originalPrice: "INR 20,299",
    image:
      "https://dumbphones.co.in/wp-content/uploads/2025/05/WhatsApp-Image-2025-05-30-at-5.19.37-PM-1-300x300.jpeg",
    gallery: [
      "https://dumbphones.co.in/wp-content/uploads/2025/05/WhatsApp-Image-2025-05-30-at-5.19.37-PM.jpeg",
      "https://dumbphones.co.in/wp-content/uploads/2025/05/WhatsApp-Image-2025-05-30-at-5.19.38-PM.jpeg"
    ],
    tag: "Compact keypad",
    bestFor: ["Students", "Parents", "Compact Android"],
    summary: "A smaller keypad Android choice for people who want essentials without a large screen.",
    useCases: ["Student focus phone", "Parent WhatsApp phone", "Small backup device"],
    apps: { whatsapp: true, upi: true, maps: true, playStore: true, noCamera: false },
    specs: {
      display: "2.8 inch touch + keypad",
      form: "Compact keypad Android",
      ram: "3GB",
      storage: "32GB",
      battery: "Light daily use"
    },
    trust: ["Original unit", "App demo available", "COD eligible"],
    tone: "silver"
  },
  {
    id: "qin-f22-no-camera",
    name: "Qin F22 No Camera",
    slug: "qin-f22-without-camera-version",
    price: "INR 12,799",
    originalPrice: "INR 16,699",
    image:
      "https://dumbphones.co.in/wp-content/uploads/2025/10/Qin-F22-without-camera-version-300x300.jpeg",
    gallery: [
      "https://dumbphones.co.in/wp-content/uploads/2025/10/Qin-F22-without-camera-version-7.jpeg",
      "https://dumbphones.co.in/wp-content/uploads/2025/10/Qin-F22-without-camera-version-6.jpeg"
    ],
    tag: "No camera",
    bestFor: ["No Camera", "Students"],
    summary: "A practical no-camera keypad Android for offices, schools and restricted spaces.",
    useCases: ["No-camera office", "School compliant phone", "Low distraction daily phone"],
    apps: { whatsapp: true, upi: true, maps: true, playStore: true, noCamera: true },
    specs: {
      display: "3.5 inch touch + keypad",
      form: "No-camera keypad Android",
      ram: "3GB",
      storage: "32GB",
      battery: "Daily use"
    },
    trust: ["No-camera verified", "Video demo available", "COD eligible"],
    tone: "forest"
  },
  {
    id: "duoqin-f25-pro",
    name: "Duoqin F25 Pro",
    slug: "duoqin-f25-pro",
    price: "INR 22,999",
    originalPrice: "INR 28,899",
    image: "https://dumbphones.co.in/wp-content/uploads/2026/02/Qin-F25-Pro-1-300x300.webp",
    gallery: [
      "https://dumbphones.co.in/wp-content/uploads/2026/02/DocScanner-30-Jan-2026-6-15-pm1-16-1.webp",
      "https://dumbphones.co.in/wp-content/uploads/2026/02/DocScanner-30-Jan-2026-6-15-pm1-10.webp"
    ],
    tag: "New arrival",
    bestFor: ["UPI + Maps", "Premium"],
    summary: "A newer smart dumbphone for users who want a more current Android keypad experience.",
    useCases: ["Modern keypad Android", "UPI-ready minimalist phone", "Premium compact phone"],
    apps: { whatsapp: true, upi: true, maps: true, playStore: true, noCamera: false },
    specs: {
      display: "Compact touch + keypad",
      form: "Modern keypad Android",
      ram: "4GB",
      storage: "64GB",
      battery: "Daily use"
    },
    trust: ["Original unit", "Live demo", "Dispatch support"],
    tone: "amber"
  },
  {
    id: "bluefox-nx1",
    name: "BLUEFOX Nx1",
    slug: "small-fox-nx1",
    price: "INR 17,799",
    originalPrice: "INR 23,199",
    image: "https://dumbphones.co.in/wp-content/uploads/2025/10/18-300x300.webp",
    gallery: [
      "https://dumbphones.co.in/wp-content/uploads/2025/10/BLUEFOX-Nx18128GB-black.webp",
      "https://dumbphones.co.in/wp-content/uploads/2025/10/BLUEFOX-Nx18128GB-Blue.webp"
    ],
    tag: "High storage",
    bestFor: ["UPI + Maps", "Premium"],
    summary: "A high-storage international Android option for buyers who want more app headroom.",
    useCases: ["App-heavy minimalism", "Backup work phone", "Power user compact phone"],
    apps: { whatsapp: true, upi: true, maps: true, playStore: true, noCamera: false },
    specs: {
      display: "Compact touchscreen",
      form: "Compact Android",
      ram: "8GB",
      storage: "128GB",
      battery: "Daily use"
    },
    trust: ["International version", "Demo before dispatch", "Support available"],
    tone: "blue"
  },
  {
    id: "jelly-star",
    name: "Unihertz Jelly Star",
    slug: "jelly-star",
    price: "INR 24,999",
    image: "https://dumbphones.co.in/wp-content/uploads/2025/10/jelly-star-red-3-300x300.png",
    gallery: [
      "https://dumbphones.co.in/wp-content/uploads/2025/10/jelly-star-red-1-1.png",
      "https://dumbphones.co.in/wp-content/uploads/2025/10/Unihertz-Jelly-Star-blue.png"
    ],
    tag: "Tiny Android",
    bestFor: ["Compact Android", "Premium"],
    summary: "A tiny full Android phone for users who want pocketability without giving up apps.",
    useCases: ["Tiny daily driver", "Travel phone", "Minimal Android phone"],
    apps: { whatsapp: true, upi: true, maps: true, playStore: true, noCamera: false },
    specs: {
      display: "Tiny touchscreen",
      form: "Mini Android",
      ram: "8GB",
      storage: "256GB",
      battery: "Compact daily use"
    },
    trust: ["Original Unihertz unit", "Color options", "Video demo"],
    tone: "crimson"
  },
  {
    id: "unihertz-titan-2",
    name: "Unihertz Titan 2",
    slug: "unihertz-titan-2",
    price: "INR 55,999",
    originalPrice: "INR 72,999",
    image: "https://dumbphones.co.in/wp-content/uploads/2026/02/Unihertz-Titan-2_page-0007-300x300.webp",
    gallery: [
      "https://dumbphones.co.in/wp-content/uploads/2026/02/Unihertz-Titan-2_page-0010.webp",
      "https://dumbphones.co.in/wp-content/uploads/2026/02/Unihertz-Titan-2_page-0002.webp"
    ],
    tag: "Premium QWERTY",
    bestFor: ["Premium"],
    summary: "A premium QWERTY-style Android choice for buyers who type a lot and want rarity.",
    useCases: ["Premium productivity", "QWERTY typing", "Collector-grade device"],
    apps: { whatsapp: true, upi: true, maps: true, playStore: true, noCamera: false },
    specs: {
      display: "Large touchscreen + QWERTY",
      form: "Premium QWERTY Android",
      ram: "Premium config",
      storage: "Large storage",
      battery: "Heavy daily use"
    },
    trust: ["Premium original stock", "Live demo required", "Dispatch support"],
    tone: "graphite"
  }
];
