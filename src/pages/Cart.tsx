import { MdDelete } from "react-icons/md";
import { useCart } from "../components/context/CartContext";
import Counter from "../components/Counter/Counter";
import Footer from "../components/layout/Footer/Footer";
import Header from "../components/layout/Header/Header";
import { Link } from "react-router";

const Cart = () => {
  const { cartProducts, totalPrice, removeFromCart, clearCart } = useCart();
  return (
    <div className="flex flex-col min-h-screen overflow-hidden">
      <Header />
      {cartProducts.length > 0 ? (
        <main className="container mx-auto py-20 flex flex-col gap-10 flex-1 min-h-0">
          <h1 className="font-normal text-[36px] leading-[3.8888888226615057%] text-[#2a254b]">
            Your shopping cart
          </h1>
          <div className="grid grid-cols-4 mt-12">
            <p className="font-normal text-[14px] leading-[9.999999829701014%] text-[#2a254b] col-span-2">
              Product
            </p>
            <p className="font-normal text-[14px] leading-[9.999999829701014%] text-[#2a254b] col-span-1">
              Quantity
            </p>
            <p className="font-normal text-[14px] leading-[9.999999829701014%] text-[#2a254b] col-span-1">
              Price
            </p>
          </div>
          <div className="flex flex-col gap-5 overflow-y-auto flex-1 pr-5 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-gray-300 [&::-webkit-scrollbar-thumb]:rounded-full">
            {cartProducts.map((item, index) => (
              <article
                className="grid grid-cols-4 bg-white rounded shadow-md p-5 relative "
                key={index}
              >
                <div className="col-span-2 flex ">
                  <div className="max-w-33">
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="w-full h-full"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <h2 className="font-normal text-[20px] text-[#2a254b]">
                      {item.title}
                    </h2>
                    <p className="w-45 font-normal text-[14px] text-[#2a254b]">
                      Lorem ipsum dolor sit amet consectetur adipisicing.
                    </p>
                    <p className="font-normal text-[16px] text-[#2a254b]">
                      {item.price}$
                    </p>
                  </div>
                </div>
                <div className="col-span-1 relative">
                  <div className="absolute top-10 -left-9">
                    <Counter id={item.id} />
                  </div>
                </div>
                <div className="col-span-1 relative">
                  <p className="absolute top-10 left-3">
                    {(item.price * item.quantity!).toFixed(2)}$
                  </p>
                </div>
                <button
                  className="absolute top-3 right-5"
                  onClick={() => removeFromCart(item.id)}
                >
                  <MdDelete className="w-6 h-6 hover:opacity-70 duration-300 cursor-pointer" />
                </button>
              </article>
            ))}
          </div>
          <div className="flex justify-between items-end">
            <button
              className="font-normal text-[16px] bg-[#2a254b] px-12  h-15 text-white hover:opacity-70 duration-300 cursor-pointer"
              onClick={clearCart}
            >
              Clear cart
            </button>
            <div className="flex flex-col items-end gap-3 w-71">
              <p className="font-normal text-[20px]  text-right text-[#4e4d93]">
                Subtotal {totalPrice.toFixed(2)}$
              </p>
              <p className="font-normal text-[14px] mb-2 text-right text-[#4e4d93]">
                Taxes and shipping are calculated at checkout
              </p>
              <Link
                to={"/checkout"}
                className="font-normal text-[16px] bg-[#2a254b] px-12 py-4 text-white hover:opacity-70 duration-300 cursor-pointer"
              >
                Go to checkout
              </Link>
            </div>
          </div>
        </main>
      ) : (
        <h1 className="text-3xl text-center flex justify-center items-center flex-1">
          Корзина пуста
        </h1>
      )}
      <Footer />
    </div>
  );
};

export default Cart;
