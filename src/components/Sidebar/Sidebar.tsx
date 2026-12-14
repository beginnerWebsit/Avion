import axios from "axios";
import React, { useEffect, useState } from "react";
import type { IProductCategory } from "../../types/categories.types";
import { CiSearch } from "react-icons/ci";
import { useFilter } from "../context/FilterContext";

interface ISidebarProps {
  setCurrentPage: (page: number) => void;
}

const Sidebar = ({ setCurrentPage }: ISidebarProps) => {
  const [categories, setCategories] = useState<string[]>([]);
  const {
    searchQuery,
    setSearchQuery,
    setSelectedCategory,
    selectedMinPrice,
    setSelectedMinPrice,
    selectedMaxPrice,
    setSelectedMaxPrice,
  } = useFilter();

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

  const handleChangeSearchQuery = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCurrentPage(1);
    setSearchQuery(e.target.value);
  };

  const handleChangeCategory = (category: string) => {
    setCurrentPage(1);
    setSelectedCategory(category);
  };

  const handleChangeMinPrice = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCurrentPage(1);
    setSelectedMinPrice(+e.target.value);
  };
  const handleChangeMaxPrice = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCurrentPage(1);
    setSelectedMaxPrice(+e.target.value);

    if (+e.target.value === 0) setSelectedMaxPrice(2 ** 123);
  };

  const handleResetClick = () => {
    setSearchQuery("");
    setSelectedCategory("");
    setSelectedMinPrice(0);
    setSelectedMaxPrice(2 ** 123);
  };

  return (
    <aside className="w-64 shrink-0  p-6  bg-white flex justify-between flex-col">
      <div>
        <div className=" relative">
          <input
            type="text"
            className="bg-[#c1c1c1] px-3 py-1 rounded-xl"
            value={searchQuery}
            onChange={handleChangeSearchQuery}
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
                    onClick={() => handleChangeCategory(category)}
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
              <div className="relative w-full flex items-center justify-between">
                <input
                  type="number"
                  className="px-4 py-2 bg-[#c1c1c1] w-20 rounded-lg"
                  placeholder="Min"
                  value={selectedMinPrice ? selectedMinPrice : ""}
                  onChange={handleChangeMinPrice}
                />
                <input
                  type="number"
                  className="px-4 py-2 bg-[#c1c1c1] w-20 rounded-lg"
                  placeholder="Max"
                  value={selectedMaxPrice != 2 ** 123 ? selectedMaxPrice : ""}
                  onChange={handleChangeMaxPrice}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <button
        onClick={handleResetClick}
        className="bg-black px-8 py-4 rounded-xl text-white text-xl hover:opacity-70 duration-300 cursor-pointer"
      >
        RESET
      </button>
    </aside>
  );
};

export default Sidebar;
