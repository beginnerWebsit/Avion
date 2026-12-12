import { BsStarFill } from "react-icons/bs";
import type { IProduct } from "../../types/Product.types";

const Product = ({ title, price, rating, thumbnail }: IProduct) => {
  return (
    <article className="bg-[#f9f9f9] rounded shadow-xl p-5 h-70 hover:opacity-70 duration-300 cursor-pointer w-70">
      <div className="w-40 h-40  mx-auto">
        <img src={thumbnail} alt={title} className="w-full h-full" />
      </div>
      <div>
        <h3 className="font-bold text-xl mb-1">{title}</h3>
        <div className="flex justify-between items-center">
          <p className="text-[16px]">{price}$</p>
          <p className="text-[16px] flex items-center gap-2">
            {rating} <BsStarFill />
          </p>
        </div>
      </div>
    </article>
  );
};

export default Product;
