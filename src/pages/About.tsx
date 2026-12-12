import { useState } from "react";
import Banner from "../components/layout/Banners/Banner";
import Header from "../components/layout/Header/Header";
import AboutImage from "../assets/images/about-image.jpg";
import { Link } from "react-router";
import Differences from "../components/layout/Differences/Differences";
import SignUp from "../components/layout/SignUp/SignUp";
import Footer from "../components/layout/Footer/Footer";

const About = () => {
  const [isOpen, setIsOpen] = useState(true);
  return (
    <>
      {isOpen && <Banner isOpen={isOpen} setIsOpen={setIsOpen} />}

      <Header isOpen={isOpen} />
      <main className="">
        <section className="container mx-auto mt-17 mb-20 flex justify-center">
          <h1 className=" text-4xl max-w-175">
            A brand built on the love of craftmanship, quality and outstanding
            customer service
          </h1>
        </section>
        <section className="flex justify-between gap-5 container mx-auto mb-30">
          <div className="flex flex-col justify-between ml-21 mt-18 mb-14 w-full">
            <div>
              <h2 className="text-3xl text-[#2a254b] max-w-lg">
                From a studio in London to a global brand with over 400 outlets
              </h2>
              <p className="max-w-lg text-[16px]">
                When we started Avion, the idea was simple. Make high quality
                furniture affordable and available for the mass market.
              </p>
              <p className="max-w-lg text-[16px]">
                Handmade, and lovingly crafted furniture and homeware is what we
                live, breathe and design so our Chelsea boutique become the
                hotbed for the London interior design community.
              </p>
            </div>
            <Link
              to={"/catalog"}
              className="bg-[#2a254b] text-white hover:opacity-70 duration-300 py-4 text-center text-[16px] w-40 h-14"
            >
              Open Catalog
            </Link>
          </div>
          <div className="w-full">
            <img
              src={AboutImage}
              alt="about-image"
              className="w-full
            h-auto"
            />
          </div>
        </section>
        <Differences />
        <SignUp />
      </main>
      <Footer />
    </>
  );
};

export default About;
