import { IoCartOutline } from "react-icons/io5";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import MiniCart from "../../Cart/MiniCart";
import { Link, NavLink } from "react-router";

interface ICartDrawer {
  isCartOpen: boolean;
  setIsCartOpen: (isCartOpen: boolean) => void;
}

interface IHeaderProps {
  isOpen?: boolean;
}

const Header = ({ isOpen }: IHeaderProps) => {
  const [isCartOpen, setIsCartOpen] = useState(false);

  const CartDrawer = ({ isCartOpen, setIsCartOpen }: ICartDrawer) => {
    useEffect(() => {
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") setIsCartOpen(false);
      };
      if (isCartOpen) {
        document.body.style.overflow = "hidden";

        window.addEventListener("keydown", handleKeyDown);
      }
      return () => {
        document.body.style.overflow = "visible";
        window.removeEventListener("keydown", handleKeyDown);
      };
    }, [isCartOpen]);
  };
  CartDrawer({ isCartOpen, setIsCartOpen });

  return (
    <header className={isOpen ? "mt-10" : ""}>
      <div className="flex justify-between items-center p-5 border-b border-gray-300">
        <Link to={"/"} className="font-normal text-2xl text-gray-900">
          Avion
        </Link>
        <nav>
          <ul className="flex gap-30 xl:gap-20 lg:gap-15 md:gap-10 sm:gap-5">
            <li className="font-normal text-[16px] text-gray-500">
              <NavLink
                to={"/"}
                className="hover:opacity-70 duration-300 active:opacity-70 cursor-pointer"
              >
                Home
              </NavLink>{" "}
            </li>
            <li className="font-normal text-[16px] text-gray-500">
              <NavLink
                to={"/about"}
                className="hover:opacity-70 duration-300 active:opacity-70 cursor-pointer"
              >
                About
              </NavLink>
            </li>
            <li className="font-normal text-[16px] text-gray-500 ">
              <NavLink
                to={"/catalog"}
                className="hover:opacity-70 duration-300 active:opacity-70 cursor-pointer"
              >
                Catalog
              </NavLink>
            </li>
            <li className="font-normal text-[16px] text-gray-500">
              <NavLink
                to={"/cart"}
                className="hover:opacity-70 duration-300 active:opacity-70 cursor-pointer"
              >
                Cart
              </NavLink>
            </li>
          </ul>
        </nav>
        <button
          onClick={() => setIsCartOpen(true)}
          className="inline-block mr-4"
          aria-label="Open Cart"
        >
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
              onClick={() => setIsCartOpen(false)}
              aria-hidden="true"
              className="fixed inset-0 bg-[rgba(0,0,0,0.5)] z-40"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 border-0 w-full max-w-120 bg-gray-100 shadow-2xl z-50"
            >
              <MiniCart setIsCartOpen={setIsCartOpen} />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
