import React from "react";
import img from "../../public/about1.jpg";
import { Link } from "react-router-dom";

const Work = () => {
  return (
    <>
      <div className="hero bg-base-200 min-h-screen p-20 mt-10 bg-gray-50">
        <div className="hero-content flex flex-col p-20 md:flex-row items-center justify-center gap-20 text-center md:text-left">
          {/* Text Content */}
          <div className="max-w-lg">
            <h2>How We Work</h2>
            <h1 className="text-5xl font-bold">
              We got you covered with our{" "}
              <span className="text-blue-500">Expert Services.</span>
            </h1>
            <p className="py-6">
              Rapid tace Recovery offers a range of intelligence, investigative
              and asset recovery services across all international
              jurisdictions. If you have been a victim of an internet scam or
              organised fraud such as investment fraud, cryptocurrency scams,
              fake online forex trading or securities fraud, we have an
              international team that has recovered millions of dollars in
              assets for clients.
              <br />
               For further information or to discuss
              assistance, contact Rapid Trace today.
            </p>

            <hr />
           
          </div>
          <div>
            <img src={img} alt="" className="rounded-2xl " />
          </div>
        </div>

        <div className="ml-[80px]">
          <button className="px-7 py-2 border-2 border-[#222] rounded-full font-medium text-xl hover:bg-[#eef1fd] transition hover:scale-105">
            <Link to="/contact" className="cursor-pointer hover:text-blue-500 transition">CONTACT</Link>
          </button>
        </div>
      </div>
    </>
  );
};

export default Work;
