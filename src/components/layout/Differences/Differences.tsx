import { CiCreditCard1, CiDeliveryTruck } from "react-icons/ci";
import { IoIosCheckmarkCircleOutline } from "react-icons/io";
import { LuSprout } from "react-icons/lu";

const Differences = () => {
  return (
    <section className="container mx-auto mb-20">
      <h2 className="text-2xl text-center mb-12">
        What makes our brand different
      </h2>
      <div className="flex wrap gap-10">
        <article className="flex flex-col gap-5">
          <CiDeliveryTruck className="w-6 h-6" />
          <h3 className="text-xl">Next day as standard</h3>
          <p className="text-[16px]">
            Order before 3pm and get your order the next day as standard
          </p>
        </article>
        <article className="flex flex-col gap-5">
          <IoIosCheckmarkCircleOutline className="w-6 h-6" />
          <h3 className="text-xl">Made by true artisans</h3>
          <p className="text-[16px]">
            Handmade crafted goods made with real passion and craftmanship
          </p>
        </article>
        <article className="flex flex-col gap-5">
          <CiCreditCard1 className="w-6 h-6" />
          <h3 className="text-xl">Unbeatable prices</h3>
          <p className="text-[16px]">
            For our materials and quality you won’t find better prices anywhere
          </p>
        </article>
        <article className="flex flex-col gap-5">
          <LuSprout className="w-6 h-6" />
          <h3 className="text-xl">Recycled packaging</h3>
          <p className="text-[16px]">
            We use 100% recycled packaging to ensure our footprint is manageable
          </p>
        </article>
      </div>
    </section>
  );
};

export default Differences;
