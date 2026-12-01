export type CategoryId =
  | 'ethnic-wear'
  | 'western-wear'
  | 'dresses'
  | 'co-ord-sets'
  | 'sarees'
  | 'kurtis'
  | 'party-wear'
  | 'festive-edit';

export interface CollectionItem {
  id: CategoryId;
  title: string;
  subtitle: string;
  editorialNote: string;
  image: string;
}

export interface GarmentProduct {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: CategoryId;
  categoryLabel: string;
  image: string;
  /** Additional verified views when genuinely available */
  galleryImages: string[];
  fabric: string;
  fit: string;
  colorName: string;
  colorHex: string;
  sizes: string[];
  description: string;
  stylingNote: string;
  careNote: string;
  occasion: string;
  isNewArrival?: boolean;
  isFeatured?: boolean;
  /** Only populated when a verified product-specific GLB/GLTF model exists */
  model3dUrl?: string;
}
