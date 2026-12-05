export type ProductCategory =
  | "veg-pickles"
  | "non-veg-pickles"
  | "sweets"
  | "karam-podis";

export type PackWeight = "250g" | "500g" | "1kg";

export const PACK_WEIGHTS: PackWeight[] = ["250g", "500g", "1kg"];

export function formatPrice(amount: number): string {
  const hasDecimals = Math.abs(amount - Math.round(amount)) > 0.001;
  return amount.toLocaleString("en-IN", {
    minimumFractionDigits: hasDecimals ? 2 : 0,
    maximumFractionDigits: 2,
  });
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  categoryLabel: string;
  price: number;
  weight: PackWeight;
  prices: Record<PackWeight, number>;
  priceUnitLabel: string;
  image: string;
  badge?: "Best Seller" | "Signature" | "Guntur Special" | "Festive Favorite" | "Pure Ghee";
  spiceLevel?: "Mild" | "Medium" | "Hot" | "Extra Hot" | "Sweet";
  rating: number;
  reviewsCount: number;
  shortDescription: string;
  ingredients: string[];
  isVeg: boolean;
}

export interface CategoryTile {
  id: ProductCategory;
  title: string;
  subtitle: string;
  countLabel: string;
  image: string;
  accentColor: string;
}

export const BUSINESS_INFO = {
  brandName: "GSK FOODS",
  tagline: "Taste of Guntur",
  subtitle: "Taste of Tradition, Quality & Trust",
  phone: "9948243318",
  phoneFormatted: "+91 99482 43318",
  email: "gskfoods.official@gmail.com",
  address: "Nehru Nagar 10th line, Guntur",
  cityState: "Guntur, Andhra Pradesh, India",
  social: {
    facebook: "GSK Foods Official",
    facebookUrl: "https://facebook.com",
    instagram: "gskfoods_official",
    instagramUrl: "https://instagram.com/gskfoods_official",
  },
  hours: {
    summary: "24/7",
    mondayToFriday: "Open 24/7",
    saturday: "24/7",
    sunday: "24/7",
  },
  about: {
    title: "GSK FOODS – Taste of Tradition, Quality & Trust",
    paragraphs: [
      "GSK FOODS is dedicated to bringing authentic, flavorful and traditional pickles to every home. With a passion for rich taste, quality ingredients and traditional recipes, we aim to deliver delicious food products that bring people together around the joy of eating.",
      "We focus on providing quality pickles prepared with care, attention to taste, and a commitment to customer satisfaction. Our goal is to preserve traditional flavors while maintaining consistent quality and building a trusted food brand.",
      "At GSK FOODS, every product reflects our dedication to taste, tradition and quality.",
    ],
  },
  services: [
    {
      id: "traditional-pickles",
      title: "Traditional Pickles",
      description:
        "A variety of flavorful, traditional pickles inspired by authentic recipes.",
      icon: "jar",
    },
    {
      id: "quality-food-products",
      title: "Quality Food Products",
      description:
        "Food products prepared with a focus on ingredient quality, taste and consistency.",
      icon: "award",
    },
    {
      id: "custom-orders",
      title: "Custom Orders",
      description:
        "Orders based on customer requirements and available product varieties.",
      icon: "package",
    },
    {
      id: "customer-focused-service",
      title: "Customer-Focused Service",
      description:
        "We value customer satisfaction, reliable service and long-term relationships.",
      icon: "heart",
    },
  ],
};

export const CATEGORIES: CategoryTile[] = [
  {
    id: "veg-pickles",
    title: "Veg Pickles",
    subtitle: "Authentic Andhra Sun-Cured Pachadi",
    countLabel: "7 Varieties • 250g / 500g / 1kg",
    image: "/images/products/avakaya.jpg",
    accentColor: "#1E7E34",
  },
  {
    id: "non-veg-pickles",
    title: "Non-Veg Pickles",
    subtitle: "Spicy Guntur Meat & Seafood Pickles",
    countLabel: "7 Varieties • 250g / 500g / 1kg",
    image: "/images/products/chicken-pickle.jpg",
    accentColor: "#E51E25",
  },
  {
    id: "sweets",
    title: "Sweets & Snacks",
    subtitle: "Homemade Jaggery & Pure Ghee Delicacies",
    countLabel: "9 Varieties • 250g / 500g / 1kg",
    image: "/images/products/ghee-ariselu.jpg",
    accentColor: "#D68641",
  },
  {
    id: "karam-podis",
    title: "Karam Podis",
    subtitle: "Stone-Ground Guntur Spice Powders",
    countLabel: "3 Varieties • 250g / 500g / 1kg",
    image: "/images/products/guntur-karam.jpg",
    accentColor: "#8B1218",
  },
];

export const PRODUCTS: Product[] = [
  // ===================== VEG PICKLES (500g) =====================
  {
    id: "veg-avakaya",
    slug: "avakaya-pickle",
    name: "Avakaya Pickle",
    category: "veg-pickles",
    categoryLabel: "Veg Pickles",
    price: 250,
    weight: "500g",
    prices: { "250g": 125, "500g": 250, "1kg": 500 },
    priceUnitLabel: "₹250 / 500g",
    image: "/images/products/avakaya.jpg",
    badge: "Best Seller",
    spiceLevel: "Hot",
    rating: 4.9,
    reviewsCount: 184,
    shortDescription:
      "Classic Guntur-style raw mango avakaya cured with cold-pressed oil, mustard flour, garlic, and fiery red chillies.",
    ingredients: [
      "Raw Mango",
      "Guntur Red Chilli",
      "Mustard Powder",
      "Cold-Pressed Sesame Oil",
      "Fenugreek",
      "Garlic",
    ],
    isVeg: true,
  },
  {
    id: "veg-gongura",
    slug: "gongura-pickle",
    name: "Gongura Pickle",
    category: "veg-pickles",
    categoryLabel: "Veg Pickles",
    price: 250,
    weight: "500g",
    prices: { "250g": 125, "500g": 250, "1kg": 500 },
    priceUnitLabel: "₹250 / 500g",
    image: "/images/products/gongura.jpg",
    badge: "Signature",
    spiceLevel: "Hot",
    rating: 4.9,
    reviewsCount: 152,
    shortDescription:
      "Tangy farm-fresh red sorrel (gongura) leaves slow-cooked with roasted spices, garlic, and aromatic Guntur chillies.",
    ingredients: [
      "Fresh Gongura Leaves",
      "Guntur Red Chilli",
      "Garlic",
      "Coriander",
      "Cumin",
      "Sesame Oil",
    ],
    isVeg: true,
  },
  {
    id: "veg-lemon",
    slug: "lemon-pickle",
    name: "Lemon Pickle",
    category: "veg-pickles",
    categoryLabel: "Veg Pickles",
    price: 220,
    weight: "500g",
    prices: { "250g": 110, "500g": 220, "1kg": 440 },
    priceUnitLabel: "₹220 / 500g",
    image: "/images/products/lemon-pickle.jpg",
    spiceLevel: "Medium",
    rating: 4.8,
    reviewsCount: 96,
    shortDescription:
      "Sun-matured juicy Andhra lemons blended with turmeric, fenugreek, and vibrant red chilli masala.",
    ingredients: [
      "Fresh Lemons",
      "Red Chilli Powder",
      "Turmeric",
      "Fenugreek Seeds",
      "Crystal Salt",
      "Oil",
    ],
    isVeg: true,
  },
  {
    id: "veg-tomato",
    slug: "tomato-pickle",
    name: "Tomato Pickle",
    category: "veg-pickles",
    categoryLabel: "Veg Pickles",
    price: 220,
    weight: "500g",
    prices: { "250g": 110, "500g": 220, "1kg": 440 },
    priceUnitLabel: "₹220 / 500g",
    image: "/images/products/tomato-pickle.jpg",
    badge: "Best Seller",
    spiceLevel: "Medium",
    rating: 4.9,
    reviewsCount: 138,
    shortDescription:
      "Sun-dried ripe country tomatoes tempered with tamarind, roasted garlic, mustard seeds, and curry leaves.",
    ingredients: [
      "Ripe Country Tomatoes",
      "Tamarind",
      "Guntur Chilli",
      "Garlic",
      "Mustard",
      "Curry Leaves",
    ],
    isVeg: true,
  },
  {
    id: "veg-ginger",
    slug: "ginger-pickle",
    name: "Ginger Pickle",
    category: "veg-pickles",
    categoryLabel: "Veg Pickles",
    price: 220,
    weight: "500g",
    prices: { "250g": 110, "500g": 220, "1kg": 440 },
    priceUnitLabel: "₹220 / 500g",
    image: "/images/products/ginger-pickle.jpg",
    spiceLevel: "Medium",
    rating: 4.8,
    reviewsCount: 89,
    shortDescription:
      "Zesty Allam Pachadi balancing fresh ginger, jaggery sweetness, tamarind tang, and Guntur chilli warmth—perfect for tiffins.",
    ingredients: [
      "Fresh Ginger",
      "Tamarind",
      "Organic Jaggery",
      "Red Chilli",
      "Urad Dal",
      "Sesame Oil",
    ],
    isVeg: true,
  },
  {
    id: "veg-usiri",
    slug: "usiri-amla-pickle",
    name: "Usiri (Amla) Pickle",
    category: "veg-pickles",
    categoryLabel: "Veg Pickles",
    price: 250,
    weight: "500g",
    prices: { "250g": 125, "500g": 250, "1kg": 500 },
    priceUnitLabel: "₹250 / 500g",
    image: "/images/products/usiri-pickle.jpg",
    spiceLevel: "Medium",
    rating: 4.8,
    reviewsCount: 74,
    shortDescription:
      "Nutrient-rich Indian gooseberries (Usirikaya) gently spiced with mustard, turmeric, and traditional Andhra tadka.",
    ingredients: [
      "Fresh Amla (Usiri)",
      "Mustard Seeds",
      "Turmeric",
      "Red Chilli",
      "Fenugreek",
      "Sesame Oil",
    ],
    isVeg: true,
  },
  {
    id: "veg-pandu-mirchi",
    slug: "pandu-mirchi-pickle",
    name: "Pandu Mirchi Pickle",
    category: "veg-pickles",
    categoryLabel: "Veg Pickles",
    price: 250,
    weight: "500g",
    prices: { "250g": 125, "500g": 250, "1kg": 500 },
    priceUnitLabel: "₹250 / 500g",
    image: "/images/products/pandu-mirchi.jpg",
    badge: "Guntur Special",
    spiceLevel: "Extra Hot",
    rating: 4.9,
    reviewsCount: 141,
    shortDescription:
      "Guntur's iconic ripe red chilli pickle stone-ground with tamarind, garlic, and tempered mustard—a bold flavor explosion.",
    ingredients: [
      "Ripe Guntur Red Chillies",
      "Tamarind",
      "Garlic",
      "Fenugreek",
      "Mustard",
      "Sesame Oil",
    ],
    isVeg: true,
  },

  // ===================== NON-VEG PICKLES (500g) =====================
  {
    id: "nonveg-chicken",
    slug: "chicken-pickle",
    name: "Chicken Pickle",
    category: "non-veg-pickles",
    categoryLabel: "Non-Veg Pickles",
    price: 450,
    weight: "500g",
    prices: { "250g": 225, "500g": 450, "1kg": 900 },
    priceUnitLabel: "₹450 / 500g",
    image: "/images/products/chicken-pickle.jpg",
    badge: "Best Seller",
    spiceLevel: "Hot",
    rating: 4.9,
    reviewsCount: 215,
    shortDescription:
      "Traditional bone-in Andhra chicken pickle slow-roasted in groundnut oil with freshly pounded garam masala and Guntur chilli.",
    ingredients: [
      "Farm Fresh Chicken",
      "Guntur Red Chilli",
      "Ginger-Garlic",
      "Whole Spices",
      "Lemon",
      "Groundnut Oil",
    ],
    isVeg: false,
  },
  {
    id: "nonveg-boneless-chicken",
    slug: "boneless-chicken-pickle",
    name: "Boneless Chicken Pickle",
    category: "non-veg-pickles",
    categoryLabel: "Non-Veg Pickles",
    price: 500,
    weight: "500g",
    prices: { "250g": 250, "500g": 500, "1kg": 1000 },
    priceUnitLabel: "₹500 / 500g",
    image: "/images/products/boneless-chicken.jpg",
    badge: "Signature",
    spiceLevel: "Hot",
    rating: 5.0,
    reviewsCount: 247,
    shortDescription:
      "Succulent 100% boneless chicken cubes marinated in authentic Andhra spices, fried crisp, and steeped in aromatic masala oil.",
    ingredients: [
      "Boneless Chicken Breast",
      "Guntur Chilli",
      "Curry Leaves",
      "Roasted Cumin & Coriander",
      "Garlic",
      "Oil",
    ],
    isVeg: false,
  },
  {
    id: "nonveg-mutton",
    slug: "mutton-pickle",
    name: "Mutton Pickle",
    category: "non-veg-pickles",
    categoryLabel: "Non-Veg Pickles",
    price: 600,
    weight: "500g",
    prices: { "250g": 300, "500g": 600, "1kg": 1200 },
    priceUnitLabel: "₹600 / 500g",
    image: "/images/products/mutton-pickle.jpg",
    badge: "Guntur Special",
    spiceLevel: "Hot",
    rating: 4.9,
    reviewsCount: 163,
    shortDescription:
      "Tender boneless goat meat cubes cooked down in rich Guntur spice paste, aromatic cloves, cinnamon, and pure cold-pressed oil.",
    ingredients: [
      "Tender Mutton",
      "Guntur Red Chilli",
      "Cloves & Cinnamon",
      "Ginger-Garlic",
      "Lemon",
      "Oil",
    ],
    isVeg: false,
  },
  {
    id: "nonveg-prawn",
    slug: "prawn-pickle",
    name: "Prawn Pickle",
    category: "non-veg-pickles",
    categoryLabel: "Non-Veg Pickles",
    price: 450,
    weight: "500g",
    prices: { "250g": 225, "500g": 450, "1kg": 900 },
    priceUnitLabel: "₹450 / 500g",
    image: "/images/products/prawn-pickle.jpg",
    badge: "Best Seller",
    spiceLevel: "Hot",
    rating: 4.9,
    reviewsCount: 179,
    shortDescription:
      "Fresh coastal prawns cleaned, turmeric-seared, and coated in tangy, spicy Andhra masala with crispy curry leaves.",
    ingredients: [
      "Fresh Cleaned Prawns",
      "Guntur Chilli",
      "Turmeric",
      "Garlic",
      "Lemon Juice",
      "Curry Leaves",
    ],
    isVeg: false,
  },
  {
    id: "nonveg-gongura-chicken",
    slug: "gongura-chicken-pickle",
    name: "Gongura Chicken Pickle",
    category: "non-veg-pickles",
    categoryLabel: "Non-Veg Pickles",
    price: 550,
    weight: "500g",
    prices: { "250g": 275, "500g": 550, "1kg": 1100 },
    priceUnitLabel: "₹550 / 500g",
    image: "/images/products/gongura-chicken.jpg",
    badge: "Signature",
    spiceLevel: "Hot",
    rating: 4.9,
    reviewsCount: 134,
    shortDescription:
      "Juicy chicken pieces married with tangy red gongura sorrel paste and roasted Guntur chillies for an irresistible Andhra classic.",
    ingredients: [
      "Tender Chicken",
      "Fresh Gongura Leaves",
      "Guntur Chilli",
      "Garlic",
      "Spices",
      "Oil",
    ],
    isVeg: false,
  },
  {
    id: "nonveg-gongura-mutton",
    slug: "gongura-mutton-pickle",
    name: "Gongura Mutton Pickle",
    category: "non-veg-pickles",
    categoryLabel: "Non-Veg Pickles",
    price: 700,
    weight: "500g",
    prices: { "250g": 350, "500g": 700, "1kg": 1400 },
    priceUnitLabel: "₹700 / 500g",
    image: "/images/products/gongura-mutton.jpg",
    badge: "Guntur Special",
    spiceLevel: "Hot",
    rating: 5.0,
    reviewsCount: 118,
    shortDescription:
      "Our royal delicacy: slow-braised tender mutton infused with tangy gongura leaves and fiery spice blends.",
    ingredients: [
      "Boneless Mutton",
      "Gongura Leaves",
      "Guntur Red Chilli",
      "Garam Masala",
      "Garlic",
      "Oil",
    ],
    isVeg: false,
  },
  {
    id: "nonveg-gongura-prawn",
    slug: "gongura-prawn-pickle",
    name: "Gongura Prawn Pickle",
    category: "non-veg-pickles",
    categoryLabel: "Non-Veg Pickles",
    price: 550,
    weight: "500g",
    prices: { "250g": 275, "500g": 550, "1kg": 1100 },
    priceUnitLabel: "₹550 / 500g",
    image: "/images/products/gongura-prawn.jpg",
    spiceLevel: "Hot",
    rating: 4.9,
    reviewsCount: 109,
    shortDescription:
      "Plump spiced prawns folded into velvety, sour-spicy Andhra gongura paste—crafted for hot steamed rice and ghee.",
    ingredients: [
      "Cleaned Prawns",
      "Gongura Sorrel",
      "Red Chilli",
      "Garlic",
      "Mustard",
      "Curry Leaves",
    ],
    isVeg: false,
  },

  // ===================== TRADITIONAL SWEETS (1kg) =====================
  {
    id: "sweet-sunnundalu",
    slug: "sunnundalu",
    name: "Sunnundalu",
    category: "sweets",
    categoryLabel: "Sweets & Snacks",
    price: 700,
    weight: "1kg",
    prices: { "250g": 175, "500g": 350, "1kg": 700 },
    priceUnitLabel: "₹700 / kg",
    image: "/images/products/sunnundalu.jpg",
    badge: "Best Seller",
    spiceLevel: "Sweet",
    rating: 4.9,
    reviewsCount: 162,
    shortDescription:
      "Slow-roasted black urad dal stone-milled and hand-rolled with pure farm ghee and organic jaggery.",
    ingredients: ["Roasted Urad Dal", "Pure Cow Ghee", "Organic Jaggery", "Cardamom"],
    isVeg: true,
  },
  {
    id: "sweet-chalimidi",
    slug: "chalimidi",
    name: "Chalimidi",
    category: "sweets",
    categoryLabel: "Sweets & Snacks",
    price: 450,
    weight: "1kg",
    prices: { "250g": 112.5, "500g": 225, "1kg": 450 },
    priceUnitLabel: "₹450 / kg",
    image: "/images/products/chalimidi.jpg",
    spiceLevel: "Sweet",
    rating: 4.8,
    reviewsCount: 68,
    shortDescription:
      "Soft, aromatic traditional Andhra rice flour sweet cooked in rich jaggery syrup with coconut and cardamom.",
    ingredients: ["Rice Flour", "Jaggery", "Fresh Coconut", "Ghee", "Cardamom"],
    isVeg: true,
  },
  {
    id: "sweet-dry-fruit-laddu",
    slug: "dry-fruit-laddu",
    name: "Dry Fruit Laddu",
    category: "sweets",
    categoryLabel: "Sweets & Snacks",
    price: 1000,
    weight: "1kg",
    prices: { "250g": 250, "500g": 500, "1kg": 1000 },
    priceUnitLabel: "₹1,000 / kg",
    image: "/images/products/dry-fruit-laddu.jpg",
    badge: "Festive Favorite",
    spiceLevel: "Sweet",
    rating: 5.0,
    reviewsCount: 145,
    shortDescription:
      "Wholesome energy laddus packed with roasted almonds, cashews, pistachios, figs, and premium dates—zero refined sugar.",
    ingredients: ["Almonds", "Cashews", "Pistachios", "Dates", "Figs", "Pure Ghee"],
    isVeg: true,
  },
  {
    id: "sweet-ghee-ariselu",
    slug: "ghee-ariselu",
    name: "Ghee Ariselu",
    category: "sweets",
    categoryLabel: "Sweets & Snacks",
    price: 500,
    weight: "1kg",
    prices: { "250g": 125, "500g": 250, "1kg": 500 },
    priceUnitLabel: "₹500 / kg",
    image: "/images/products/ghee-ariselu.jpg",
    badge: "Pure Ghee",
    spiceLevel: "Sweet",
    rating: 4.9,
    reviewsCount: 173,
    shortDescription:
      "Golden festive Andhra Ariselu handcrafted with aged rice flour, dark jaggery, toasted sesame seeds, and pure ghee.",
    ingredients: ["Rice Flour", "Organic Jaggery", "Pure Ghee", "White Sesame Seeds"],
    isVeg: true,
  },
  {
    id: "sweet-normal-ariselu",
    slug: "normal-ariselu",
    name: "Normal Ariselu",
    category: "sweets",
    categoryLabel: "Sweets & Snacks",
    price: 400,
    weight: "1kg",
    prices: { "250g": 100, "500g": 200, "1kg": 400 },
    priceUnitLabel: "₹400 / kg",
    image: "/images/products/normal-ariselu.jpg",
    spiceLevel: "Sweet",
    rating: 4.8,
    reviewsCount: 112,
    shortDescription:
      "Crisp-edged, soft-centered traditional Sankranti Ariselu prepared with fresh rice batter and natural palm jaggery.",
    ingredients: ["Rice Flour", "Jaggery", "Sesame Seeds", "Refined Sunflower Oil"],
    isVeg: true,
  },
  {
    id: "sweet-rava-laddu",
    slug: "rava-laddu",
    name: "Rava Laddu",
    category: "sweets",
    categoryLabel: "Sweets & Snacks",
    price: 350,
    weight: "1kg",
    prices: { "250g": 87.5, "500g": 175, "1kg": 350 },
    priceUnitLabel: "₹350 / kg",
    image: "/images/products/rava-laddu.jpg",
    spiceLevel: "Sweet",
    rating: 4.8,
    reviewsCount: 95,
    shortDescription:
      "Melt-in-the-mouth roasted semolina laddus studded with golden raisins, cashews, and fragrant cardamom.",
    ingredients: ["Bombay Rava", "Sugar", "Ghee", "Cashews", "Raisins", "Cardamom"],
    isVeg: true,
  },
  {
    id: "sweet-palli-chaka",
    slug: "palli-chaka",
    name: "Palli Chaka",
    category: "sweets",
    categoryLabel: "Sweets & Snacks",
    price: 400,
    weight: "1kg",
    prices: { "250g": 100, "500g": 200, "1kg": 400 },
    priceUnitLabel: "₹400 / kg",
    image: "/images/products/palli-chaka.jpg",
    spiceLevel: "Sweet",
    rating: 4.8,
    reviewsCount: 104,
    shortDescription:
      "Crunchy peanut chikki slabs crafted from slow-roasted Guntur groundnuts bound in glossy golden jaggery caramel.",
    ingredients: ["Roasted Peanuts", "Organic Jaggery", "Cardamom", "Ghee"],
    isVeg: true,
  },
  {
    id: "sweet-bellam-kajjikayalu",
    slug: "bellam-kajjikayalu",
    name: "Bellam Kajjikayalu",
    category: "sweets",
    categoryLabel: "Sweets & Snacks",
    price: 500,
    weight: "1kg",
    prices: { "250g": 125, "500g": 250, "1kg": 500 },
    priceUnitLabel: "₹500 / kg",
    image: "/images/products/bellam-kajjikayalu.jpg",
    badge: "Festive Favorite",
    spiceLevel: "Sweet",
    rating: 4.9,
    reviewsCount: 129,
    shortDescription:
      "Flaky crescent pastries stuffed with toasted coconut, roasted semolina, sesame, and fragrant bellam (jaggery).",
    ingredients: ["Wheat Flour", "Dry Coconut", "Jaggery", "Poppy Seeds", "Cardamom"],
    isVeg: true,
  },
  {
    id: "sweet-kaju-pakam",
    slug: "kaju-pakam",
    name: "Kaju Pakam",
    category: "sweets",
    categoryLabel: "Sweets & Snacks",
    price: 999,
    weight: "1kg",
    prices: { "250g": 249.75, "500g": 499.5, "1kg": 999 },
    priceUnitLabel: "₹999 / kg",
    image: "/images/products/kaju-pakam.jpg",
    badge: "Signature",
    spiceLevel: "Sweet",
    rating: 5.0,
    reviewsCount: 116,
    shortDescription:
      "Rich, crunchy whole-cashew pakam glazed in golden jaggery and pure ghee—an indulgent festive treat.",
    ingredients: ["Whole Goan Cashews", "Jaggery", "Pure Ghee", "Cardamom"],
    isVeg: true,
  },

  // ===================== KARAM PODIS (250g) =====================
  {
    id: "podi-idli-karam",
    slug: "idli-karam-podi",
    name: "Idli Karam Podi",
    category: "karam-podis",
    categoryLabel: "Karam Podis",
    price: 180,
    weight: "250g",
    prices: { "250g": 180, "500g": 360, "1kg": 720 },
    priceUnitLabel: "₹180 / 250g",
    image: "/images/products/idli-karam.jpg",
    badge: "Best Seller",
    spiceLevel: "Medium",
    rating: 4.9,
    reviewsCount: 158,
    shortDescription:
      "Coarse, aromatic Andhra Idli Karam roasted with urad dal, chana dal, sesame, garlic, and Guntur red chillies.",
    ingredients: [
      "Urad Dal",
      "Chana Dal",
      "Guntur Red Chilli",
      "Garlic",
      "Sesame Seeds",
      "Salt",
    ],
    isVeg: true,
  },
  {
    id: "podi-karivepaku-karam",
    slug: "karivepaku-karam-podi",
    name: "Karivepaku Karam Podi",
    category: "karam-podis",
    categoryLabel: "Karam Podis",
    price: 180,
    weight: "250g",
    prices: { "250g": 180, "500g": 360, "1kg": 720 },
    priceUnitLabel: "₹180 / 250g",
    image: "/images/products/karivepaku-karam.jpg",
    badge: "Signature",
    spiceLevel: "Medium",
    rating: 4.9,
    reviewsCount: 121,
    shortDescription:
      "Fresh shade-dried curry leaves blended with roasted lentils, cumin, tamarind, and garlic for piping hot rice or dosa.",
    ingredients: [
      "Fresh Curry Leaves",
      "Urad & Chana Dal",
      "Tamarind",
      "Garlic",
      "Cumin",
      "Red Chilli",
    ],
    isVeg: true,
  },
  {
    id: "podi-guntur-red-chilli",
    slug: "guntur-red-chilli-karam",
    name: "Guntur Red Chilli Karam",
    category: "karam-podis",
    categoryLabel: "Karam Podis",
    price: 150,
    weight: "250g",
    prices: { "250g": 150, "500g": 300, "1kg": 600 },
    priceUnitLabel: "₹150 / 250g",
    image: "/images/products/guntur-karam.jpg",
    badge: "Guntur Special",
    spiceLevel: "Extra Hot",
    rating: 4.9,
    reviewsCount: 144,
    shortDescription:
      "Authentic single-origin Guntur Sannam red chilli karam pounded with garlic and cumin—fiery color and unforgettable heat.",
    ingredients: ["Guntur Red Chillies", "Garlic", "Cumin Seeds", "Crystal Salt"],
    isVeg: true,
  },
];

export const TESTIMONIALS = [
  {
    id: "t1",
    name: "Lakshmi Narayana",
    location: "Vijayawada",
    product: "Avakaya & Boneless Chicken Pickle",
    rating: 5,
    quote:
      "The Avakaya tastes exactly like my grandmother used to make in Guntur! And the Boneless Chicken Pickle has tender pieces and authentic spice balance—never overly oily.",
  },
  {
    id: "t2",
    name: "Padmavathi Rao",
    location: "Hyderabad",
    product: "Gongura Mutton Pickle & Sunnundalu",
    rating: 5,
    quote:
      "Ordered custom gift boxes for my son abroad. The Gongura Mutton Pickle and pure ghee Sunnundalu arrived fresh, tightly sealed, and full of homemade aroma.",
  },
  {
    id: "t3",
    name: "Srinivasulu Reddy",
    location: "Guntur",
    product: "Pandu Mirchi & Idli Karam Podi",
    rating: 5,
    quote:
      "Living in Guntur, we know authentic karam. GSK Foods uses real Guntur chillies and fresh ingredients—available 24/7 whenever family visits!",
  },
  {
    id: "t4",
    name: "Anitha Chowdary",
    location: "Bengaluru",
    product: "Ghee Ariselu & Dry Fruit Laddu",
    rating: 5,
    quote:
      "Tried their festive sweets for Sankranti. Ghee Ariselu were crisp yet soft inside, and the Dry Fruit Laddus had generous nuts without extra sugar.",
  },
];

export const CULINARY_STORIES = [
  {
    id: "s1",
    tag: "Guntur Heritage",
    title: "Why Guntur Red Chillies Define Authentic Andhra Avakaya",
    excerpt:
      "From sun-ripened Guntur Sannam chillies to cold-pressed sesame oil, discover the craft behind every jar of GSK Foods Avakaya.",
    readTime: "3 min read",
    image: "/images/products/avakaya.jpg",
  },
  {
    id: "s2",
    tag: "Kitchen Secrets",
    title: "The Art of Roasting Boneless Chicken & Mutton Pickles",
    excerpt:
      "Slow-cooking tender cuts with freshly pounded spices ensures long shelf life and deep coastal Andhra flavor in every spoon.",
    readTime: "4 min read",
    image: "/images/products/chicken-pickle.jpg",
  },
  {
    id: "s3",
    tag: "Festive Tradition",
    title: "Pure Ghee & Jaggery: How Our Ariselu & Chalimidi Are Made",
    excerpt:
      "Hand-crafted in small batches using farm jaggery, rice batter, and pure ghee, preserving timeless Telugu festive warmth.",
    readTime: "3 min read",
    image: "/images/banners/sweets-tradition.jpg",
  },
];

export const FAQS = [
  {
    q: "How are GSK Foods pickles prepared and preserved?",
    a: "All GSK Foods Veg and Non-Veg pickles are handcrafted in small batches in Guntur using traditional sun-curing, high-grade cold-pressed oils, and authentic spices without artificial preservatives.",
  },
  {
    q: "Do you accept custom orders and bulk festive packs?",
    a: "Yes! Custom Orders are one of our core services. Call us 24/7 at 9948243318 or email gskfoods.official@gmail.com for wedding favors, NRI travel packing, or custom spice levels.",
  },
  {
    q: "What are the pack sizes and pricing for pickles, sweets, and karam podis?",
    a: "All GSK Foods Veg Pickles (₹110–₹500), Non-Veg Pickles (₹225–₹1,400), Sweets & Snacks (₹87.50–₹1,000), and Karam Podis (₹150–₹720) are available in 250g, 500g, and 1kg packs.",
  },
  {
    q: "What are GSK Foods' business hours and location?",
    a: "We are located at Nehru Nagar 10th line, Guntur, and operate 24/7 (including Saturday and Sunday) to serve orders and inquiries anytime.",
  },
];
