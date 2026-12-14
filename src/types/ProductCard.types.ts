export interface IProduct {
  id: number;
  title: string;
  price: number;
  rating: number;
  thumbnail?: string;
  category?: string;
  description?: string;
  images?: string[];
}
