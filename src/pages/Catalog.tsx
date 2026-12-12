import { useEffect, useState } from "react";
import Header from "../components/layout/Header/Header";
import Sidebar from "../components/Sidebar/Sidebar";
import type { IProduct } from "../types/Product.types";
import axios from "axios";
import Product from "../components/Product/Product";

const Catalog = () => {
  const [products, setProducts] = useState<IProduct[] | []>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;
  const totalPages = Math.ceil(100 / 12);

  const getPaginationButtons = () => {
    let buttons: number[] = [];
    let startPage = Math.max(1, currentPage - 2);
    let endPage = Math.min(totalPages, currentPage + 2);

    if (currentPage - 2 < 1) endPage = 3;
    if (currentPage + 2 > totalPages) startPage = 7;

    for (let page = startPage; page <= endPage; page++) {
      buttons.push(page);
    }
    return buttons;
  };

  useEffect(() => {
    const getProducts = () => {
      axios
        .get(
          `https://dummyjson.com/products?skip=${(currentPage - 1) * itemsPerPage}&limit=${itemsPerPage}`,
        )
        .then((response) => setProducts(response.data.products))
        .catch((error) => console.error("Error fetching products", error));
    };

    getProducts();
  }, [currentPage]);

  const handlePageChange = (page: number) => {
    if (page > 0 && page <= totalPages) setCurrentPage(page);
  };

  return (
    <div className="h-screen flex flex-col bg-white">
      <Header />
      <main className="flex flex-1 container mx-auto">
        <Sidebar />
        <div className="grid grid-cols-4 gap-5 m-10">
          {products.map((product, index) => (
            <Product
              key={index}
              title={product.title}
              price={product.price}
              rating={product.rating}
              thumbnail={product.thumbnail}
            />
          ))}
        </div>
      </main>
      <div className="container mx-auto pl-75 pr-10 -mt-20 flex justify-between mb-10">
        <button
          className="bg-black text-white w-30 h-13 rounded-xl"
          disabled={currentPage === 1}
          onClick={() => handlePageChange(currentPage - 1)}
        >
          Previous
        </button>
        <div className="flex gap-2">
          {getPaginationButtons().map((page, index) => (
            <button
              onClick={() => handlePageChange(page)}
              className={`rounded-full  border w-8 h-8 cursor-pointer ${page === currentPage ? "bg-black text-white" : ""}`}
              key={index}
            >
              {page}
            </button>
          ))}
        </div>
        <button
          className="bg-black text-white w-30 h-13 rounded-xl"
          disabled={currentPage === totalPages}
          onClick={() => handlePageChange(currentPage + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Catalog;
