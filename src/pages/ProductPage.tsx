import { useEffect, useState } from "react";
import Footer from "../components/layout/Footer/Footer";
import Header from "../components/layout/Header/Header";
import axios from "axios";
import { Link, useParams } from "react-router";
import type { IProductPage } from "../types/ProductPage.types";
import Counter from "../components/Counter/Counter";

const ProductPage = () => {
  const { id } = useParams();
  const [count, setCount] = useState(0);
  const [product, setProduct] = useState<IProductPage | null>(null);

  useEffect(() => {
    axios
      .get<IProductPage>(`https://dummyjson.com/products/${id}`)
      .then((response) => setProduct(response.data))
      .then((error) => console.error(`Error fetching product`, error));
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [id]);

  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    axios
      .get(" https://dummyjson.com/products")
      .then((response) =>
        setProducts(
          response.data.products.sort(() => 0.5 - Math.random()).slice(0, 4),
        ),
      )
      .catch((error) => console.error("Error fetching products", error));
  }, [id]);

  const handleClick = () => {
    if (!count) {
      setCount(count + 1);
    }

    if (count) {
      setCount(0);
    }
  };

  return (
    <div className="bg-white">
      <Header />
      <main>
        <section className="bg-[#f9f9f9]">
          <div className="flex justify-between gap-12 container mx-auto py-12">
            <div className=" bg-white rounded-2xl shadow-xl">
              <img src={product?.images[0]} alt="" className="max-w-150" />
            </div>
            <div className="flex flex-col gap-20">
              <div>
                <h1 className="font-normal text-[36px] text-[#2a254b] mb-4">
                  {product?.title}
                </h1>
                <p className="font-normal text-[24px] text-[#2a254b]">
                  {product?.price}$
                </p>
              </div>
              <div>
                <h2 className="font-normal text-[16px] text-[#2a254b] mb-4">
                  Product description
                </h2>
                <p className="font-normal text-[16px] text-[#2a254b]">
                  {product?.description}
                </p>
              </div>
              <div>
                <h2 className="font-normal text-[16px] text-[#2a254b] mb-4">
                  Quantitity
                </h2>
                <div className="w-30 h-12 bg-white text-black flex justify-between items-center">
                  <Counter count={count} setCount={setCount} />
                </div>
              </div>
              <button
                className="flex justify-center items-center gap-2.5 bg-[#2a254b] px-8 py-4 border text-white w-full cursor-pointer hover:opacity-70 duration-300"
                onClick={handleClick}
              >
                {count ? "Remove from cart" : "Add to cart"}
              </button>
            </div>
          </div>
        </section>
        <section className="container mx-auto mb-30">
          <h2 className="mt-30 mb-10 text-3xl font-bold">
            You might like this
          </h2>
          <div className="flex justify-between wrap gap-5">
            {products.map((product, index) => (
              <Link
                to={`/catalog/${product.id}`}
                key={index}
                className="flex flex-col justify-between gap-3 bg-white rounded shadow-xl p-5"
              >
                <img src={product.thumbnail} alt={product.title} />
                <h3>{product.title}</h3>
                <p>{product.price} $</p>
              </Link>
            ))}
          </div>
          <Link
            to={"/catalog"}
            className="flex justify-center items-center mt-10 bg-white rounded-lg shadow-2xl p-5 w-42 h-12 mx-auto hover:opacity-70 duration-300 cursor-pointer"
          >
            View Collection
          </Link>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ProductPage;
