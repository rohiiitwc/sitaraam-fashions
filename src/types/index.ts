export type CollectionSlug = 'men' | 'women' | 'kids' | 'sarees';

export type SareeCategory = 'Silk Sarees' | 'Cotton Sarees' | 'Festive Sarees' | 'Everyday Sarees';

export interface Product {
  id: string;
  name: string;
  collection: CollectionSlug;
  subcategory: string;
  sareeCategory?: SareeCategory;
  description: string;
  price: number; // Illustrative sample price in INR
  image: string;
  gallery?: string[];
  colors: { name: string; hex: string }[];
  sizes?: string[];
  fit?: 'Regular' | 'Slim' | 'Relaxed';
  style?: string;
  ageGroup?: 'Boys' | 'Girls' | 'Infants & Toddlers';
  fabric: string; // Marked clearly as illustrative/inspired where unverified
  occasion: string;
  borderStyle?: string;
  pattern?: string;
  sareeDetails?: {
    weaveOrDesign: string;
    borderDetails: string;
    blousePiece: string;
    lengthNote: string;
  };
  availability: 'In Stock (Sample)' | 'Limited Sample' | 'Out of Stock (Sample)';
  isNewArrival?: boolean;
  isBestSeller?: boolean;
  sampleRating?: number; // Illustrative sample rating
  sampleReviewCount?: number;
  sampleLabel: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor: string;
  selectedSize?: string;
}

export interface FilterState {
  category: string;
  priceRange: [number, number];
  colors: string[];
  sizes: string[];
  occasions: string[];
  fabrics: string[];
  fits: string[];
  ageGroups: string[];
  borderStyles: string[];
  patterns: string[];
  sareeCategories: string[];
  onlyInStock: boolean;
  onlyNewArrivals: boolean;
  onlyBestSellers: boolean;
}

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'newest' | 'best-selling';

export interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'info' | 'warning';
}
