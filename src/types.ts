export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  ram: number;
  storage: number;
  screen: number;
  battery: number;
  emoji: string;
  image?: string;
  accent: string;
}

export interface SpecRow {
  label: string;
  format: (product: Product) => string;
}
