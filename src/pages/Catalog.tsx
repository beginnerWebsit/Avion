import { useEffect, useState } from "react";
import Header from "../components/layout/Header/Header";
import Sidebar from "../components/Sidebar/Sidebar";
import type { IProduct } from "../types/ProductCard.types";
import axios from "axios";
import Product from "../components/Product/Product";
import { useFilter } from "../components/context/FilterContext";
import Footer from "../components/layout/Footer/Footer";

const Catalog = () => {
  const [allProducts, setAllProducts] = useState<IProduct[] | []>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const itemsPerPage = 8;
  const { searchQuery, selectedCategory, selectedMinPrice, selectedMaxPrice } =
    useFilter();

  useEffect(() => {
    setLoading(true);
    setError(null);
    axios
      .get("https://dummyjson.com/products?limit=0")
      .then((response) => setAllProducts(response.data.products))
      .catch((error) => {
        console.error("Error fetching products", error);
        setError("Не удалось загрузить каталог. Пожалуйста, попробуйте позже");
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-xl text-gray-500 animate-pulse ">
          Загрузка товаров...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col justify-center items-center h-64 text-red-500">
        <p className="text-xl mb-4">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 duration-300 cursor-pointer"
        >
          Попробовать снова
        </button>
      </div>
    );
  }

  const filteredProducts = allProducts.filter((product) => {
    const filteredSearch = searchQuery
      ? product.title.toLowerCase().includes(searchQuery.toLowerCase())
      : true;
    const filteredCategory = selectedCategory
      ? product.category === selectedCategory
      : true;
    const filteredMinPrice = selectedMinPrice
      ? product.price >= selectedMinPrice
      : true;
    const filteredMaxPrice = selectedMaxPrice
      ? product.price <= selectedMaxPrice
      : true;

    return (
      filteredSearch && filteredCategory && filteredMinPrice && filteredMaxPrice
    );
  });

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  const handlePageChange = (page: number) => {
    if (page > 0 && page <= totalPages) setCurrentPage(page);
  };

  const getPaginationButtons = () => {
    let buttons: number[] = [];
    let startPage = Math.max(1, currentPage - 2);
    let endPage = Math.min(totalPages, currentPage + 2);

    for (let page = startPage; page <= endPage; page++) {
      buttons.push(page);
    }
    return buttons;
  };

  return (
    <div className="h-screen flex flex-col bg-white">
      <Header />
      <main className="flex flex-1 container mx-auto">
        <Sidebar setCurrentPage={setCurrentPage} />
        <div className="grid grid-cols-4 gap-x-20 gap-y-0 m-10">
          {filteredProducts
            .slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)
            .map((product, index) => (
              <Product
                key={index}
                id={product.id}
                title={product.title}
                price={product.price}
                rating={product.rating}
                thumbnail={product.thumbnail}
                product={product}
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
          {getPaginationButtons().length != 1 &&
            getPaginationButtons().map((page, index) => (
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
      <Footer />
    </div>
  );
};

export default Catalog;
