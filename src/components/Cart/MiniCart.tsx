import { IoCloseSharp } from "react-icons/io5";
import { Link } from "react-router";

interface IMiniCartProps {
  setIsCartOpen: (isOpen: boolean) => void;
}

const MiniCart = ({ setIsCartOpen }: IMiniCartProps) => {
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
      {/* Продукты, которые будут в корзине */}
      <div className="mt-auto">
        <div className="w-full py-4 px-4 flex justify-between font-semibold text-[18px]  border-t border-gray-500">
          <p>Subtotal</p>
          <p>200,00 $</p>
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
