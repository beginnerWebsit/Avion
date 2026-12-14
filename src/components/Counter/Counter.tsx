import type { ICartProduct } from "../../types/cartProduct.types";
import { useCart } from "../context/CartContext";

interface CounterProps {
  id: number;
  product?: ICartProduct;
}

const Counter = ({ id, product }: CounterProps) => {
  const { cartProducts, updateQuantity, addToCart, removeFromCart } = useCart();
  const item = cartProducts.find((item) => item.id === +id);
  const quantity = item ? item.quantity : 0;

  const handleChange = (e: any) => {
    if (!cartProducts.find((item) => item.id === +id)) {
      addToCart(product!);
    } else {
      updateQuantity(+id!, +e.target.value);
    }
  };

  const handleAddClick = () => {
    if (!cartProducts.find((item) => item.id === +id)) {
      addToCart(product!);
    } else {
      updateQuantity(+id!, quantity! + 1);
    }
  };

  const handleRemoveClick = () => {
    if (quantity === 1) {
      removeFromCart(+id);
    } else {
      updateQuantity(+id!, quantity! - 1);
    }
  };

  console.log(cartProducts);

  return (
    <div className="bg-[#f9f9f9] py-2 rounded shadow-md">
      <button
        className="w-[33%]"
        onClick={handleRemoveClick}
        // disabled={quantity == 0}
      >
        -
      </button>
      <input
        type="number"
        className="w-[33%] text-center"
        value={quantity}
        onChange={handleChange}
      />
      <button
        className="w-[33%]"
        onClick={handleAddClick}
        disabled={quantity! === 99}
      >
        +
      </button>
    </div>
  );
};

export default Counter;
