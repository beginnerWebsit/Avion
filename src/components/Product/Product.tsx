import { BsStarFill } from "react-icons/bs";
import type { IProduct } from "../../types/ProductCard.types";
import { Link } from "react-router";

const Product = ({ id, title, price, rating, thumbnail }: IProduct) => {
  return (
    <article className="bg-[#f9f9f9] rounded shadow-xl p-5 h-82  w-70 text-[16px]">
      <Link to={`/catalog/${id}`}>
        <div className="hover:opacity-70 duration-300 cursor-pointer">
          <div className="w-30 h-40  mx-auto">
            <img src={thumbnail} alt={title} className="w-full h-full" />
          </div>
          <div>
            <h3 className="font-bold text-xl mb-1">{title}</h3>
            <div className="flex justify-between items-center">
              <p className="">{price}$</p>
              <p className="text-[16px] flex items-center gap-2">
                {rating} <BsStarFill />
              </p>
            </div>
          </div>
          {/* <div className="w-full">
        </div> */}
        </div>
      </Link>
      <button className="w-full bg-black text-white z-999 cursor-pointer py-2 mt-2 rounded-lg hover:opacity-70 duration-300 mb-2">
        Add to Cart
      </button>
    </article>
  );
};

export default Product;
