import type { IProduct } from "./ProductCard.types";

export interface ICartProduct extends IProduct {
  quantity?: number;
}
