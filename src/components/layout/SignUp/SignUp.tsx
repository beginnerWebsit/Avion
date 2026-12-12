const SignUp = () => {
  return (
    <>
      <section className="container mx-auto p-10 mb-10">
        <div className="bg-white py-20">
          <h2 className="text-4xl text-center mb-8">
            Join the club and get the benefits
          </h2>
          <p className="text-[16px] text-center mx-auto max-w-120 mb-8">
            Sign up for our newsletter and receive exclusive offers on new
            ranges, sales, pop up stores and more
          </p>
          <form className="flex justify-center items-center">
            <input
              type="text"
              className="bg-[#f9f9f9] px-8 py-2 max-w-88 w-full h-14"
              placeholder="your@email.com"
            />
            <button className="px-8 py-2 bg-[#2a254b] h-14 text-white hover:opacity-70 duration-300 cursor-pointer">
              Sign up
            </button>
          </form>
        </div>
      </section>
    </>
  );
};

export default SignUp;
