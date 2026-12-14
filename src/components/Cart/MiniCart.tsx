import { IoCloseSharp } from "react-icons/io5";
import { Link } from "react-router";
import { useCart } from "../context/CartContext";
import Counter from "../Counter/Counter";
import { MdDelete } from "react-icons/md";

interface IMiniCartProps {
  setIsCartOpen: (isOpen: boolean) => void;
}

const MiniCart = ({ setIsCartOpen }: IMiniCartProps) => {
  const { cartProducts, removeFromCart, totalPrice } = useCart();

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <div className="flex justify-between items-center border-b border-gray-500 p-5 pb-3">
        <h2 className="font-bold text-xl">Cart</h2>
        <button
          onClick={() => setIsCartOpen(false)}
          aria-label="Close Cart"
          className="w-5 h-5"
        >
          <IoCloseSharp className="w-full h-full" />
        </button>
      </div>
      {cartProducts ? (
        cartProducts.map((item, index) => (
          <article
            key={index}
            className="border border-[#f9f9f9] m-5 mb-0 bg-white rounded shadow-lg p-5 flex justify-between items-center gap-20 relative"
          >
            <div className="flex gap-2 items-center">
              <div className="w-13 h-13">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-full h-full"
                />
              </div>
              <div className="w-35">
                <h2 className="text-[14px] text-bold mb-2">{item.title}</h2>
                <p className="text-[12px]">{item.price}$</p>
              </div>
            </div>
            <div className="flex items-end w-30 mt-2 mr-5">
              <Counter id={item.id} product={item} />
            </div>
            <button
              className="absolute top-3 right-5"
              onClick={() => removeFromCart(item.id)}
            >
              <MdDelete className="w-4 h-4" />
            </button>
          </article>
        ))
      ) : (
        <h2 className="flex flex-1 justify-center items-center">
          Корзина Пуста
        </h2>
      )}
      <div className="mt-auto">
        <div className="w-full py-4 px-4 flex justify-between font-semibold text-[18px]  border-t border-gray-500">
          <p>Subtotal</p>
          <p>{totalPrice.toFixed(2)} $</p>
        </div>
        <div className="w-full bg-[#1e193e] text-center hover:opacity-70 duration-300 cursor-pointer">
          <Link
            to={"/cart"}
            className="text-white font-normal text-[16px] w-full h-full block  py-4"
          >
            Go To Cart
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MiniCart;
