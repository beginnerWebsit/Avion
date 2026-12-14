import React, {
  createContext,
  use,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { IProduct } from "../../types/ProductCard.types";
import type { ICartProduct } from "../../types/cartProduct.types";
import type { ICartContext } from "../../types/CartContext";

const CartContext = createContext<ICartContext | undefined>(undefined);

export const CartProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [cartProducts, setCartProducts] = useState<ICartProduct[]>(() => {
    const savedCart = localStorage.getItem("avion_cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem("avion_cart", JSON.stringify(cartProducts));
  }, [cartProducts]);

  const addToCart = (product: IProduct) => {
    setCartProducts((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id);
      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity! + 1 }
            : item,
        );
      }
      return [...prevItems, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id: number) => {
    setCartProducts(cartProducts.filter((item) => item.id !== id));
  };

  const updateQuantity = (id: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    setCartProducts(
      cartProducts.map((item) =>
        item.id === id ? { ...item, quantity } : item,
      ),
    );
  };

  const clearCart = () => {
    setCartProducts([]);
  };

  const totalPrice = cartProducts.reduce(
    (sum, item) => sum + item.quantity! * item.price,
    0,
  );
  const totalProducts = cartProducts.reduce(
    (sum, item) => sum + item.quantity!,
    0,
  );

  return (
    <CartContext.Provider
      value={{
        cartProducts,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalPrice,
        totalProducts,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = use(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a FilterProvider");
  }

  return context;
};
