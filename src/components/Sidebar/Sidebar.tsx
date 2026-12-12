import axios from "axios";
import { useEffect, useState } from "react";
import type { IProductCategory } from "../../types/categories.types";
import { CiSearch } from "react-icons/ci";

const Sidebar = () => {
  const [categories, setCategories] = useState<string[]>([]);
  useEffect(() => {
    const getCategories = () => {
      axios
        .get("https://dummyjson.com/products")
        .then((response) =>
          setCategories(
            Array.from(
              new Set(
                response.data.products.map(
                  (product: IProductCategory) => product.category,
                ),
              ),
            ),
          ),
        );
    };

    getCategories();
  }, []);

  return (
    <aside className="w-64 shrink-0  p-6  bg-white flex justify-between flex-col">
      <div>
        <div className=" relative">
          <input
            type="text"
            className="bg-[#c1c1c1] px-3 py-1 rounded-xl"
            placeholder="Search..."
          />
          <CiSearch className="absolute top-2 right-3" />
        </div>
        <div className="sticky  flex flex-col gap-10 pt-5">
          <div className="pl-10">
            <h2 className="mb-4 text-2xl">Category</h2>
            <div>
              {categories.map((category, index) => (
                <div key={index} className="flex items-center">
                  <input
                    type="radio"
                    id={category}
                    name="category"
                    className="w-4 h-4"
                  />
                  <label htmlFor={category} className="ml-2 text-[16px]">
                    {category.toUpperCase()}
                  </label>
                </div>
              ))}
            </div>
          </div>
          <div className="pl-10">
            <h2 className="mb-4 text-2xl">Price</h2>
            <div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="price1"
                  name="price"
                  className="w-4 h-4"
                />
                <label htmlFor="price1" className="ml-2 text-[16px]">
                  0-100 $
                </label>
              </div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="price2"
                  name="price"
                  className="w-4 h-4"
                />
                <label htmlFor="price2" className="ml-2 text-[16px]">
                  100-200 $
                </label>
              </div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="price3"
                  name="price"
                  className="w-4 h-4"
                />
                <label htmlFor="price3" className="ml-2 text-[16px]">
                  200+ $
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
      <button className="bg-black px-8 py-4 rounded-xl text-white text-xl hover:opacity-70 duration-300 cursor-pointer">
        RESET
      </button>
    </aside>
  );
};

export default Sidebar;
