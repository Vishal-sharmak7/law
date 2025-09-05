import React from "react";
import { Link } from "react-router-dom";

const Cta = () => {
  return (
    <>
     <section
  className="hero relative flex flex-col justify-center items-center text-white p-10 h-screen text-center bg-no-repeat bg-center bg-cover select-none"
  style={{ backgroundImage: "url('/Technology__-3.jpg')" }}
>
  {/* Blue gradient overlay */}
  <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-blue-500/50"></div>

  {/* Content */}
  <h1 className="text-[4rem] font-bold tracking-wider text-white select-none relative z-10">
    We have 20+ years experience <br /> in Investigations and Intelligence <br /> service.
  </h1>
  <p className="relative z-10">
    All our cryptocurrency investigators are highly experienced, certified
    cryptocurrency examiners with a proven track record of success, and
    access to the latest technology
  </p>
  <div className="hero-buttons flex justify-center gap-8 mt-5 relative z-10">
    <button className="px-7 py-2 border-2 border-[#fff] rounded-full font-medium text-xl hover:bg-[#eef1fd] hover:text-black transition">
      SERVICES
    </button>
    <button className="px-7 py-2 border-2 border-[#fff] rounded-full font-medium text-xl hover:bg-[#eef1fd] hover:text-black transition hover:scale-105">
      <Link to="/contact" className="cursor-pointer hover:text-blue-500 transition ">CONTACT</Link>
    </button>
  </div>
</section>

    </>
  );
};

export default Cta;
