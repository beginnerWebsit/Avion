import type { ICartProduct } from "./cartProduct.types";

export interface ICartContext {
  cartProducts: ICartProduct[];
  addToCart: (product: ICartProduct) => void;
  removeFromCart: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  clearCart: () => void;
  totalPrice: number;
  totalProducts: number;
}
