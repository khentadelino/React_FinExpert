const Hero = () => {
  return (
    <section
      className="relative text-white py-20 h-200 flex items-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
      id="home"
    >
        <div className="absolute inset-0 bg-blue-900/60"></div>

        <div className="relative container px-4 mx-auto text-center md:text-left flex flex-col items-center md:items-start">

        <p className="flex rounded-xl bg-blue-600/50 text-white py-2 px-4 mb-4 items-center justify-center md:justify-start w-max mx-auto md:mx-0 gap-2">
            <span className="w-2 h-2 bg-blue-300 rounded-full"></span>
            Trusted by 500+ Business
        </p>

        <h1 className="text-4xl font-bold mb-4">
            Precision Accounting for{" "}
            <span className="text-blue-300">Growing Business</span>
        </h1>

        <p className="text-xl mb-8 max-w-xl">
            We handle the numbers so you can handle the business, Expert tax strategy,
            bookkeeping, and CFO services tailored to your goals.
        </p>

        <div className="flex flex-col md:flex-row gap-4 items-center md:items-start w-full md:w-auto">
            <button className="btn-primary whitespace-nowrap">
            Schedule Consultation
            </button>
            <button className="btn-transparent">
            View Services
            </button>
        </div>

        </div>
    </section>
  );
};

export default Hero;