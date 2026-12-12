import { IoCloseSharp } from "react-icons/io5";
import { TbTruckDelivery } from "react-icons/tb";

interface IBannerProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const Banner = ({ isOpen, setIsOpen }: IBannerProps) => {
  return (
    <>
      {isOpen && (
        <div className="fixed top-0 left-0 right-0 p-3 flex gap-3 justify-center items-center bg-[#2a254b] text-white">
          <TbTruckDelivery className="w-5 h-5" />
          <p>Free delivery on all orders over £50 with code easter checkout</p>
          <button
            onClick={() => setIsOpen(false)}
            className="absolute top-3 right-2 w-6 h-6"
          >
            <IoCloseSharp className="w-full h-full hover:opacity-70 duration-300 cursor-pointer" />
          </button>
        </div>
      )}
    </>
  );
};

export default Banner;
