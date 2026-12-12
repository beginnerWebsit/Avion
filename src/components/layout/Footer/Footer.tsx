import axios from "axios";
import { useEffect, useState } from "react";
import {
  FaFacebookSquare,
  FaPinterest,
  FaSkype,
  FaTwitter,
} from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa6";
import { IoLogoInstagram } from "react-icons/io5";
import { Link } from "react-router";
import type { IProductCategory } from "../../../types/categories.types";

const Footer = () => {
  const [categories, setCategories] = useState([]);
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
    <footer className="bg-[#2a254b] text-white">
      <div className="container grid grid-cols-6 mx-auto pt-15 pb-10">
        <div className="col-span-1">
          <h3 className="text-xl mb-3">Menu</h3>
          <ul className="text-[16px] flex flex-col gap-3">
            <Link to={"/"}>Home</Link>
            <Link to={"/catalog"}>Popular this week</Link>
            <Link to={"/catalog"}>New arrivals</Link>
            <Link to={"/catalog"}>All products</Link>
          </ul>
        </div>
        <div className="col-span-1">
          <h2 className="text-xl mb-3">Categories</h2>
          <ul className="text-[16px] flex flex-col gap-3">
            {categories.map((category, index) => (
              <li key={index}>{category}</li>
            ))}
          </ul>
        </div>
        <div className="col-span-1">
          <h3 className="text-xl mb-3">Our company</h3>
          <ul className="text-[16px] flex flex-col gap-3">
            <Link to={"/about"}>About us</Link> 
            <li>Contact us</li>
            <li>Privacy</li>
            <li>Vacancies</li>
          </ul>
        </div>
        <div className="col-span-3">
          <h2 className="text-xl mb-3">Join our mailing list</h2>
          <div className="flex">
            <input
              type="text"
              className="bg-[rgba(255,255,255,0.15)] px-8 py-2 w-full h-14"
              placeholder="your@email.com"
            />
            <button className="px-8 py-2 bg-white h-14 text-black hover:opacity-70 duration-300 cursor-pointer border-none max-w-30 w-full">
              Sign up
            </button>
          </div>
        </div>
      </div>
      <div className="container text-white flex justify-between mx-auto border-t border-gray-600 ">
        <div className="text-[14px] my-6">Copyright 2022 Avion LTD</div>
        <div className="flex gap-6 my-6">
          <a href="#" className="w-6 h-6">
            <FaLinkedin className="w-full h-full" />
          </a>
          <a href="#" className="w-6 h-6">
            <FaFacebookSquare className="w-full h-full" />
          </a>
          <a href="#" className="w-6 h-6">
            <IoLogoInstagram className="w-full h-full" />
          </a>
          <a href="#" className="w-6 h-6">
            <FaSkype className="w-full h-full" />
          </a>
          <a href="#" className="w-6 h-6">
            <FaTwitter className="w-full h-full" />
          </a>
          <a href="#" className="w-6 h-6">
            <FaPinterest className="w-full h-full" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
