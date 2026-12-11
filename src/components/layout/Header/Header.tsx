import { IoCartOutline } from "react-icons/io5";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import MiniCart from "../../MiniCart";

const Header = () => {
  const [isCartOpen, setCartOpen] = useState<boolean>(false);

  return (
    <header>
      <div className="flex justify-between items-center p-5 border-b border-gray-300">
        <div className="font-normal text-2xl text-gray-900">Avion</div>
        <nav>
          <ul className="flex gap-5">
            <li className="font-normal text-[16px] text-gray-500">Home</li>
            <li className="font-normal text-[16px] text-gray-500">About</li>
            <li className="font-normal text-[16px] text-gray-500">Catalog</li>
            <li className="font-normal text-[16px] text-gray-500">Cart</li>
          </ul>
        </nav>
        <button onClick={() => setCartOpen(true)} className="inline-block mr-4">
          <IoCartOutline className="w-4 h-4 text-gray-600" />
        </button>
      </div>
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCartOpen(false)}
              className="fixed inset-0 bg-[rgba(0,0,0,0.5)] z-40"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 border-0 w-full max-w-120 bg-gray-100 shadow-2xl z-50"
            >
              <MiniCart setCartOpen={setCartOpen} />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
