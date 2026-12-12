import Header from "../components/layout/Header/Header";
import heroImage from "../assets/images/hero-image.jpg";
import { useEffect, useState } from "react";
import axios from "axios";
import Footer from "../components/layout/Footer/Footer";
import SignUp from "../components/layout/SignUp/SignUp";
import Differences from "../components/layout/Differences/Differences";
import { Link } from "react-router";

const Home = () => {
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    axios
      .get(" https://dummyjson.com/products?sortBy=rating&order=desc&limit=4")
      .then((response) => setProducts(response.data.products))
      .catch((error) => console.error("Error fetching products", error));
  }, []);

  console.log(products);

  return (
    <>
      <Header />
      <main>
        <section className="container mx-auto bg-[#2a254b] mt-20 mb-30">
          <div className="flex justify-between gap-5 max-h-146">
            <div className="flex flex-col justify-between m-10">
              <div>
                <h1 className="font-normal text-4xl text-white mb-8 max-w-lg">
                  The furniture brand for the future, with timeless designs
                </h1>
                <Link
                  to={"/catalog"}
                  className="bg-[rgba(249,249,249,0.15)] px-8 py-4 font-thin text-[16px] w-45 h-14 hover:opacity-70 duration-300 cursor-pointer text-white block"
                >
                  View collection
                </Link>
              </div>
              <div>
                <p className="font-normal text-[18px] text-white max-w-150">
                  A new era in eco friendly furniture with Avelon, the French
                  luxury retail brand with nice fonts, tasteful colors and a
                  beautiful way to display things digitally using modern web
                  technologies.
                </p>
              </div>
            </div>
            <div>
              <img src={heroImage} alt="hero image" />
            </div>
          </div>
        </section>
        <Differences />
        <section className="container mx-auto mb-30">
          <h2 className="mt-30 mb-10 text-3xl font-bold">
            Our popular products
          </h2>
          <div className="flex justify-between wrap gap-5">
            {products.map((product, index) => (
              <Link
                to={"/"}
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
        <SignUp />
      </main>
      <Footer />
    </>
  );
};

export default Home;
