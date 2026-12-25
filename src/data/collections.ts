import type { CollectionSlug, SareeCategory } from '../types';

export interface CollectionMeta {
  slug: CollectionSlug;
  name: string;
  shortTitle: string;
  pageTitle: string;
  description: string;
  heroImage: string;
  subcategories: {
    name: string;
    items: string[];
  }[];
}

export const COLLECTIONS: Record<CollectionSlug, CollectionMeta> = {
  men: {
    slug: 'men',
    name: 'Men',
    shortTitle: 'MEN',
    pageTitle: "Men's Fashion – Classic Style, Modern Confidence",
    description:
      'Discover versatile fashion for every part of your day, from relaxed casual outfits to elegant traditional clothing and sophisticated occasion wear.',
    heroImage: '/images/men-kurta.jpg',
    subcategories: [
      {
        name: 'Casual Wear',
        items: ['Casual shirts', 'Printed shirts', 'Polo T-shirts', 'Basic T-shirts', 'Jeans', 'Casual trousers', 'Shorts'],
      },
      {
        name: 'Traditional Wear',
        items: ['Cotton kurtas', 'Silk kurtas', 'Kurta-pajama sets', 'Nehru jackets', 'Ethnic waistcoats', 'Traditional dhotis'],
      },
      {
        name: 'Formal and Office Wear',
        items: ['Formal shirts', 'Formal trousers', 'Blazers', 'Business-casual shirts'],
      },
      {
        name: 'Occasion Wear',
        items: ['Wedding kurtas', 'Festive kurta sets', 'Designer-inspired ethnic jackets', 'Traditional celebration outfits'],
      },
    ],
  },
  women: {
    slug: 'women',
    name: 'Women',
    shortTitle: 'WOMEN',
    pageTitle: "Women's Fashion – Grace, Beauty and Confidence",
    description:
      'Explore a beautiful selection of ethnic and contemporary fashion designed for everyday elegance, festive celebrations, and special occasions.',
    heroImage: '/images/women-anarkali.jpg',
    subcategories: [
      {
        name: 'Ethnic Wear',
        items: ['Salwar suits', 'Anarkali suits', 'Churidar sets', 'Kurti sets', 'Palazzo sets', 'Embroidered ethnic outfits'],
      },
      {
        name: 'Western and Contemporary Wear',
        items: ['Dresses', 'Tops', 'Tunics', 'Co-ord sets', 'Casual trousers', 'Long skirts'],
      },
      {
        name: 'Festive and Occasion Wear',
        items: ['Embroidered suits', 'Party wear dresses', 'Festive gowns', 'Wedding guest outfits', 'Elegant ethnic sets'],
      },
      {
        name: 'Daily Wear',
        items: ['Cotton kurtis', 'Casual tops', 'Comfortable ethnic sets', 'Everyday dresses'],
      },
    ],
  },
  kids: {
    slug: 'kids',
    name: 'Kids',
    shortTitle: 'KIDS',
    pageTitle: "Kids' Fashion – Little Styles, Big Smiles",
    description:
      'Discover comfortable, colorful, and stylish clothing for children, perfect for playtime, everyday wear, family outings, and celebrations.',
    heroImage: '/images/kids-festive.jpg',
    subcategories: [
      {
        name: 'Boys',
        items: ['T-shirts', 'Shirts', 'Shorts', 'Jeans', 'Casual sets', 'Traditional kurta sets', 'Festive outfits'],
      },
      {
        name: 'Girls',
        items: ['Frocks', 'Dresses', 'Tops and skirts', 'Leggings', 'Ethnic suits', 'Lehenga sets', 'Festive dresses'],
      },
      {
        name: 'Infants and Toddlers',
        items: ['Soft cotton clothing', 'Comfortable everyday sets', 'Rompers', 'Baby dresses'],
      },
      {
        name: 'Occasion Wear',
        items: ["Boys' festive kurta sets", "Girls' traditional lehengas", 'Celebration dresses', 'Wedding outfits for children'],
      },
    ],
  },
  sarees: {
    slug: 'sarees',
    name: 'Sarees',
    shortTitle: 'SAREES',
    pageTitle: 'Sarees – The Timeless Beauty of Indian Tradition',
    description:
      'Celebrate Indian heritage through beautiful sarees that blend traditional craftsmanship, graceful designs, and timeless elegance.',
    heroImage: '/images/saree-silk.jpg',
    subcategories: [
      {
        name: 'Silk Sarees',
        items: ['Kanchipuram-Inspired', 'Soft Silk Zari', 'Banarasi-Inspired', 'Temple Border', 'Mysore-Inspired'],
      },
      {
        name: 'Cotton Sarees',
        items: ['Printed Cotton Blend', 'Handloom-Inspired', 'Soft Cotton Zari', 'Chettinad-Inspired', 'Floral Cotton'],
      },
      {
        name: 'Festive Sarees',
        items: ['Designer-Inspired', 'Embroidered Party Wear', 'Wedding Celebration', 'Traditional Zari', 'Festive Art Silk'],
      },
      {
        name: 'Everyday Sarees',
        items: ['Daily Wear Printed', 'Lightweight Georgette', 'Soft Cotton Blend', 'Casual Floral', 'Simple Border'],
      },
    ],
  },
};

export interface SareeCategoryMeta {
  title: SareeCategory;
  description: string;
  image: string;
}

export const SAREE_CATEGORIES: SareeCategoryMeta[] = [
  {
    title: 'Silk Sarees',
    description:
      'Discover luxurious silk-inspired sarees inspired by the richness of Indian tradition, featuring elegant borders, beautiful patterns, and festive appeal.',
    image: '/images/saree-silk.jpg',
  },
  {
    title: 'Cotton Sarees',
    description:
      'Enjoy the comfort and elegance of cotton and cotton-blend sarees, perfect for everyday wear, office occasions, and traditional gatherings.',
    image: '/images/saree-cotton.jpg',
  },
  {
    title: 'Festive Sarees',
    description:
      'Celebrate special occasions with beautiful festive sarees featuring rich colors, decorative borders, intricate patterns, and elegant detailing.',
    image: '/images/saree-festive.jpg',
  },
  {
    title: 'Everyday Sarees',
    description:
      'Explore lightweight, comfortable, and affordable sarees designed for effortless everyday elegance.',
    image: '/images/saree-everyday.jpg',
  },
];
