import { useForm, type SubmitHandler } from "react-hook-form";
import Header from "../components/layout/Header/Header";
import type { IForm } from "../types/form.types";
import { useState } from "react";
import { Link } from "react-router";

const Checkout = () => {
  const [isCompleted, setIsCompleted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<IForm>();

  const onSubmit: SubmitHandler<IForm> = (data) => {
    console.log(data);
    setIsCompleted(true);
  };

  return (
    <div className="flex flex-col min-h-screen relative">
      <Header />
      <main className="flex-1 container mx-auto p-10 flex flex-col justify-center items-center">
        <h1 className="text-3xl font-bold">Contact details</h1>
        <form className="mt-5" onSubmit={handleSubmit(onSubmit)}>
          <div className="flex gap-5 mb-5">
            <div className="flex flex-col gap-1">
              <input
                type="text"
                className="w-80 p-3 h-12 bg-[#e2e2e2] rounded-lg shadow-xl"
                placeholder="First name*"
                {...register("firstName", {
                  required: "This field is required",
                })}
              />
              {errors.firstName && (
                <p className="text-red-800 text-[12px]">
                  {errors.firstName.message?.toUpperCase()}
                </p>
              )}
            </div>
            <div className="flex flex-col gap-1">
              <input
                type="text"
                className="w-80 p-3 h-12 bg-[#e2e2e2] rounded-lg shadow-xl"
                placeholder="Last name*"
                {...register("lastName", {
                  required: "This field is required",
                })}
              />
              {errors.lastName && (
                <p className="text-red-800 text-[12px]">
                  {errors.lastName.message?.toUpperCase()}
                </p>
              )}
            </div>
          </div>
          <div className="flex gap-5 mb-5">
            <div className="flex flex-col gap-1">
              <input
                type="text"
                className="w-80 p-3 h-12 bg-[#e2e2e2] rounded-lg shadow-xl"
                placeholder="Email"
                {...register("email", {
                  pattern: {
                    value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                    message: "Invalid email",
                  },
                })}
              />
              {errors.email && (
                <p className="text-red-800 text-[12px]">
                  {errors.email.message?.toUpperCase()}
                </p>
              )}
            </div>
            <div className="flex flex-col gap-1">
              <input
                type="text"
                className="w-80 p-3 h-12 bg-[#e2e2e2] rounded-lg shadow-xl"
                placeholder="Phone*"
                {...register("phone", {
                  required: "This field is required",
                  pattern: {
                    value:
                      /^(?:\+7|8)[\s(-]?\d{3}[\s)-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}$/,
                    message: "Invalid phone",
                  },
                })}
              />
              {errors.phone && (
                <p className="text-red-800 text-[12px]">
                  {errors.phone.message?.toUpperCase()}
                </p>
              )}
            </div>
          </div>
          <div className="flex gap-5 mb-5">
            <div className="flex flex-col gap-1">
              <input
                type="text"
                className="w-80 p-3 h-12 bg-[#e2e2e2] rounded-lg shadow-xl"
                placeholder="Address*"
                {...register("address", { required: "This field is required" })}
              />
              {errors.address && (
                <p className="text-red-800 text-[12px]">
                  {errors.address.message?.toUpperCase()}
                </p>
              )}
            </div>
            <div className="flex flex-col gap-1">
              <input
                type="text"
                className="w-80 h-12 p-3 bg-[#e2e2e2] rounded-lg shadow-xl"
                placeholder="Index*"
                {...register("index", {
                  required: "This field is required",
                })}
              />
              {errors.index && (
                <p className="text-red-800 text-[12px]">
                  {errors.index.message?.toUpperCase()}
                </p>
              )}
            </div>
          </div>
          <div>
            <textarea
              {...register("message")}
              className="w-full h-30 p-3 bg-[#e2e2e2] rounded-lg shadow-xl"
              placeholder="Message"
            />
          </div>
          <div className="flex gap-3 justify-start items-center mt-2 mb-5">
            <input type="checkbox" id="politic" className="w-4 h-4" required />
            <label htmlFor="politic" className="w-full text-[16px] ">
              I agree with{" "}
              <a className="text-blue-500 cursor-pointer hover:text-blue-700 duration-300">
                the personal data processing policy
              </a>
            </label>
          </div>
          <button
            type="submit"
            className="w-full text-center py-4 bg-blue-600 text-white hover:opacity-70 duration-300"
          >
            Place an order
          </button>
          {isCompleted && (
            <div className="fixed inset-0 z-10 flex items-center justify-center bg-black/30 backdrop-blur-sm">
              <h2 className="text-3xl">Thank you for your order</h2>
              <Link
                to={"/"}
                className="z-20 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white shadow-lg hover:bg-blue-700"
              >
                Go to Home
              </Link>
            </div>
          )}
        </form>
      </main>
    </div>
  );
};

export default Checkout;
