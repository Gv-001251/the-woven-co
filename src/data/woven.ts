export interface CollectionCategory {
  id: string;
  slug: string;
  name: string;
  shortDesc: string;
  startingPrice: number;
  pieceCount: string;
  fabricNote: string;
  image: string;
  alt: string;
}

export interface ProductItem {
  id: string;
  name: string;
  price: number;
  category: string;
  categorySlug: string;
  fabric: string;
  fit: string;
  description: string;
  sizes: string[];
  colors: { name: string; hex: string }[];
  image: string;
  alt: string;
}

export interface StyleNavCategory {
  id: string;
  title: string;
  subtitle: string;
  count: string;
  targetSection: string;
  filterSlug: string;
  previewImage: string;
  previewAlt: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  handle: string;
  city: string;
  rating: number;
  quote: string;
  wornPiece: string;
  image: string;
  alt: string;
}

export const BRAND_STATS = [
  {
    id: "years",
    value: "05+",
    label: "Years of Design Inspiration",
    detail: "Refining urban silhouettes from studio prototypes to daily staples.",
  },
  {
    id: "styles",
    value: "25+",
    label: "Signature Styles",
    detail: "Small-batch outerwear, heavyweight fleece, and tailored street essentials.",
  },
  {
    id: "comfort",
    value: "100%",
    label: "Everyday Comfort",
    detail: "Combed 480gsm organic cotton, breathable weaves, and zero-stiffness drape.",
  },
  {
    id: "collections",
    value: "03",
    label: "Core Collections",
    detail: "Foundation Fleece, Architectural Outerwear, and Studio Jersey.",
  },
] as const;

export const FEATURED_COLLECTIONS: CollectionCategory[] = [
  {
    id: "oversized-hoodies",
    slug: "hoodies",
    name: "Oversized Hoodies",
    shortDesc: "480gsm brushed French terry with architectural drop shoulders.",
    startingPrice: 68,
    pieceCount: "08 Styles",
    fabricNote: "Heavyweight Organic Cotton",
    image: "/images/cat-hoodies.jpg",
    alt: "Model wearing an oversized heavyweight heather grey pullover hoodie outdoors",
  },
  {
    id: "essential-t-shirts",
    slug: "t-shirts",
    name: "Essential T-Shirts",
    shortDesc: "Boxy 290gsm combed jersey built for crisp layering and drape.",
    startingPrice: 35,
    pieceCount: "09 Styles",
    fabricNote: "Combed Compact Jersey",
    image: "/images/cat-tshirts.jpg",
    alt: "Model wearing a warm ivory heavyweight boxy T-shirt near Chicago limestone architecture",
  },
  {
    id: "urban-jackets",
    slug: "jackets",
    name: "Urban Jackets",
    shortDesc: "Structured waxed canvas and wool-blend outerwear for city transit.",
    startingPrice: 95,
    pieceCount: "05 Styles",
    fabricNote: "Weather-Ready Twill",
    image: "/images/cat-jackets.jpg",
    alt: "Model wearing a cropped deep charcoal urban jacket on a Chicago bridge",
  },
  {
    id: "everyday-essentials",
    slug: "essentials",
    name: "Everyday Essentials",
    shortDesc: "Relaxed wide-leg fleece sets and minimalist studio layers.",
    startingPrice: 48,
    pieceCount: "06 Styles",
    fabricNote: "Garment-Dyed Fleece",
    image: "/images/cat-essentials.jpg",
    alt: "Model seated in muted beige relaxed-fit essentials on concrete architectural steps",
  },
];

export const SHOP_PRODUCTS: ProductItem[] = [
  {
    id: "essential-oversized-hoodie",
    name: "Essential Oversized Hoodie",
    price: 68,
    category: "Oversized Hoodies",
    categorySlug: "hoodies",
    fabric: "480gsm Brushed French Terry — 100% Combed Cotton",
    fit: "Boxy drop-shoulder silhouette with double-lined hood",
    description:
      "Cut for effortless layering across Chicago's shifting seasons. Features reinforced tonal flatlock seams, wide ribbed cuffs, and a structured double-layered hood.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Warm Ivory", hex: "#F5F1EB" },
      { name: "Deep Charcoal", hex: "#191716" },
      { name: "Terracotta", hex: "#A94738" },
    ],
    image: "/images/prod-hoodie.jpg",
    alt: "Essential Oversized Hoodie in warm ivory styled against a muted studio wall",
  },
  {
    id: "urban-graphic-tee",
    name: "Urban Graphic Tee",
    price: 35,
    category: "Essential T-Shirts",
    categorySlug: "t-shirts",
    fabric: "290gsm Compact Cotton Jersey — Enzyme Washed",
    fit: "Clean studio crewneck cut with reinforced collar rib",
    description:
      "Our crisp white-ivory heavyweight studio tee engineered for daily rotation. Smooth enzyme-washed cotton holds its tailored shoulder line wash after wash.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Warm Ivory", hex: "#F5F1EB" },
      { name: "Muted Beige", hex: "#D8C9B9" },
      { name: "Deep Charcoal", hex: "#191716" },
    ],
    image: "/images/prod-tee.jpg",
    alt: "Urban Graphic Tee in crisp warm white cotton styled in studio",
  },
  {
    id: "premium-street-jacket",
    name: "Premium Street Jacket",
    price: 95,
    category: "Urban Jackets",
    categorySlug: "jackets",
    fabric: "Brushed Wool-Canvas Blend with Satin Twill Lining",
    fit: "Structured boxy crop with two-way matte hardware zip",
    description:
      "Engineered for downtown commutes and late-evening rooftop air. Detailed with hidden welt pockets, articulated sleeves, and a signature terracotta interior placket.",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Deep Charcoal", hex: "#191716" },
      { name: "Muted Beige", hex: "#D8C9B9" },
    ],
    image: "/images/prod-jacket.jpg",
    alt: "Premium Street Jacket in structured charcoal canvas worn over muted beige",
  },
  {
    id: "everyday-relaxed-fit",
    name: "Everyday Relaxed Fit",
    price: 48,
    category: "Everyday Essentials",
    categorySlug: "essentials",
    fabric: "380gsm Loopback Cotton — Soft Sand-Washed Finish",
    fit: "Relaxed wide-leg drape with internal drawcord waistband",
    description:
      "Our studio-to-street foundation piece in muted beige. Tailored with subtle pintuck pleats and deep side-seam pockets so it transitions seamlessly from morning coffee runs to gallery evenings.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Muted Beige", hex: "#D8C9B9" },
      { name: "Deep Charcoal", hex: "#191716" },
      { name: "Warm Ivory", hex: "#F5F1EB" },
    ],
    image: "/images/prod-relaxed.jpg",
    alt: "Everyday Relaxed Fit matching muted beige crewneck and wide-leg trousers",
  },
];

export const STYLE_NAV_CATEGORIES: StyleNavCategory[] = [
  {
    id: "new-arrivals",
    title: "New Arrivals",
    subtitle: "Autumn / Winter Chicago Capsule 03",
    count: "12 Pieces",
    targetSection: "#shop-the-look",
    filterSlug: "all",
    previewImage: "/images/nav-arrivals.jpg",
    previewAlt: "Seasonal capsule garments displayed on minimalist brushed steel rail",
  },
  {
    id: "hoodies-sweatshirts",
    title: "Hoodies & Sweatshirts",
    subtitle: "480gsm Heavyweight Brushed Fleece",
    count: "08 Pieces",
    targetSection: "#shop-the-look",
    filterSlug: "hoodies",
    previewImage: "/images/cat-hoodies.jpg",
    previewAlt: "Heavyweight oversized fleece hoodie lookbook preview",
  },
  {
    id: "t-shirts",
    title: "T-Shirts",
    subtitle: "290gsm Boxy Studio Jersey & Graphics",
    count: "09 Pieces",
    targetSection: "#shop-the-look",
    filterSlug: "t-shirts",
    previewImage: "/images/cat-tshirts.jpg",
    previewAlt: "Warm ivory boxy essential T-shirt lookbook preview",
  },
  {
    id: "jackets-outerwear",
    title: "Jackets & Outerwear",
    subtitle: "Structured Canvas & Architectural Layers",
    count: "05 Pieces",
    targetSection: "#shop-the-look",
    filterSlug: "jackets",
    previewImage: "/images/cat-jackets.jpg",
    previewAlt: "Cropped charcoal urban street jacket lookbook preview",
  },
  {
    id: "accessories",
    title: "Accessories",
    subtitle: "Structured Canvas Totes & Everyday Carry",
    count: "06 Pieces",
    targetSection: "#collection",
    filterSlug: "essentials",
    previewImage: "/images/nav-accessories.jpg",
    previewAlt: "Minimalist warm tan heavyweight canvas tote bag",
  },
];

export const CUSTOMER_STORIES: TestimonialItem[] = [
  {
    id: "story-noah",
    name: "Noah Mercer",
    handle: "@noahmercer.ch",
    city: "West Loop, Chicago",
    rating: 5,
    quote:
      "The heavyweight studio tee layers cleanly under structured outerwear without bunching at the collar. Easily my most-worn foundation piece all season.",
    wornPiece: "Urban Graphic Tee & Studio Layers",
    image: "/images/review-1.jpg",
    alt: "Customer wearing layered neutral outerwear and crisp white studio tee against warm plaster wall",
  },
  {
    id: "story-devon",
    name: "Devon Brooks",
    handle: "@devon.moves",
    city: "Wicker Park, Chicago",
    rating: 5,
    quote:
      "Finally a boxy tee that nails the neckline and sleeve proportion. The warm ivory fabric feels substantial right out of the box without any stiffness.",
    wornPiece: "Urban Graphic Tee",
    image: "/images/review-2.jpg",
    alt: "Customer walking through West Loop Chicago wearing the warm ivory Urban Graphic Tee",
  },
  {
    id: "story-elena",
    name: "Julian Alvarez",
    handle: "@julian.arch",
    city: "River North, Chicago",
    rating: 5,
    quote:
      "The Premium Street Jacket cuts the wind off the lakefront and pairs effortlessly over hoodies or tees. Quiet details, zero loud branding—exactly my uniform.",
    wornPiece: "Premium Street Jacket",
    image: "/images/review-3.jpg",
    alt: "Customer wearing the Premium Street Jacket on a Chicago rooftop terrace at twilight",
  },
];
