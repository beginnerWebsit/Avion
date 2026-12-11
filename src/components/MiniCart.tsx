import { IoCloseSharp } from "react-icons/io5";

interface ICartProps {
  setCartOpen: (CartState: boolean) => void;
}

const MiniCart = ({ setCartOpen }: ICartProps) => {
  return (
    <div className="h-screen flex flex-col ">
      <div className="flex justify-between items-center border-b border-gray-500 p-5 pb-3">
        <h2 className="font-bold text-xl">Cart</h2>
        <button onClick={() => setCartOpen(false)} className="w-5 h-5">
          <IoCloseSharp className="w-full h-full" />
        </button>
      </div>
      {/* Продукты, которые будут в корзине */}
      <div className="mt-auto">
        <div className="w-full py-4 px-4 flex justify-between font-semibold text-[18px]  border-t border-gray-500">
          <p>Result:</p>
          <p>200$</p>
        </div>
        <div className="w-full bg-[#1e193e] text-center hover:opacity-70 duration-300 cursor-pointer">
          <a className="text-white font-normal text-[16px] w-full h-full block  py-4">
            Go To Cart
          </a>
        </div>
      </div>
    </div>
  );
};

export default MiniCart;
