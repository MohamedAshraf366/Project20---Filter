export type ServiceType = 'design' | 'development' | 'marketing';
export type PriceRange = 'low' | 'medium' | 'high';
export type Category = 'business' | 'creative' | 'technical';

export interface Service {
  id: number;
  title: string;
  description: string;
  price: number;
  priceRange: PriceRange;
  type: ServiceType;
  category: Category;
  icon: string;
  image?: string;
}

export interface FilterState {
  type: ServiceType | 'all';
  priceRange: PriceRange | 'all';
  category: Category | 'all';
}