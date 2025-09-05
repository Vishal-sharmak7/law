import React from "react";
import logo from "../../public/logo001.png";
import Achieve from "../components/Achieve";
import Header from "./Header";
import Intro from "../components/Intro";

import Work from "../components/Work";
import Cta from "../components/Cta";
import Team from "../components/Team";
import { Link } from "react-router-dom";




const Home = () => {

  
  return (
    <>
      <div className="font-sans bg-gradient-radial from-[#eaeaff] via-[#fbfbff] to-white text-[#111]">
        
        <main className="mt-10">
        
          {/* Hero Section */}
          <section
            className="hero flex flex-col justify-start items-center p-10 h-screen text-center bg-no-repeat bg-center bg-cover select-none "
            style={{ backgroundImage: "url('/bgimg.svg')" }}
          >
            
            <img src="/logo001.png" alt="Logo" className="w-[200px] mb-5 select-none"  />
            <h1 className="text-[5rem] font-bold  tracking-wider select-none">
              PRIVATE INVESTIGATION &<br />
              RECOVERY FIRM
            </h1>
            <p>
              {" "}
              Crypto Asset Recovery · Investment Fraud · Hacked Account
              Restoration · Bank Theft · Drained Crypto Wallet · General
              Recovery Services
            </p>
            <div className="hero-buttons flex justify-center gap-8 mt-5">
              <button className="px-7 py-2 border-2 border-[#222] rounded-full font-medium text-xl hover:bg-[#eef1fd] transition">
                SERVICES
              </button>
              <button className="px-7 py-2 border-2 border-[#222] rounded-full font-medium text-xl hover:bg-[#eef1fd] transition hover:scale-105">
                <Link to="/contact" className="cursor-pointer hover:text-blue-500 transition">CONTACT</Link>
              </button>

            </div>
          </section>

          {/* Services Section */}
          <section className="services-section text-center p-5 bg-gray-50">
            <p>SERVICES</p>
            <h2 className="text-[4rem] font-bold tracking-wider">
              OUR SERVICES
            </h2>
            <p className="services-description max-w-2xl mx-auto my-5 text-base text-[#333]">
              Rapid Trace Recovery is an American-based cyber security firm
              specializing in recovering digital assets lost to scams. With over
              20 years of expertise, we offer transparent, no-upfront-fee
              services, covering fake crypto investment scam, wire fraud, and
              all types of online fraud.
            </p>

            <div className="flex justify-center items-center min-h-[calc(100vh-100px)]">
              <div className="services-grid grid p-14 grid-cols-3 grid-rows-2 gap-9">
                {[...Array(6)].map((_, i) => (
                  <div
                    key={i}
                    className="max-w-sm p-6 bg-white border border-gray-200 rounded-lg shadow-sm  flex flex-col justify-center items-center text-center"
                  >
                    <a href="#">
                      <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 ">
                        Noteworthy technology acquisitions 2021
                      </h5>
                    </a>
                    <p className="mb-3 font-normal text-gray-800 dark:text-gray-400">
                      Here are the biggest enterprise technology acquisitions of
                      2021 so far, in reverse chronological order.
                    </p>
                    <a
                      href="#"
                      className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                    >
                      Read more
                      <svg
                        className="rtl:rotate-180 w-3.5 h-3.5 ms-2"
                        aria-hidden="true"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 14 10"
                      >
                        <path
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M1 5h12m0 0L9 1m4 4L9 9"
                        />
                      </svg>
                    </a>
                  </div>
                ))}
              </div>
            </div>

            <div className="more-services">
              <button className="px-8 py-2 border-2 border-[#222] rounded-full font-medium text-sm hover:bg-[#eef1fd] transition mb-7">
                MORE SERVICES
              </button>
            </div>
          </section>

          <div className="flex justify-center items-center p-10   ">
            <div
              className="flex flex-col items-center justify-center bg-white border border-gray-200 rounded-lg shadow-sm p-6 
               md:flex-row md:max-w-xl hover:bg-gray-100 dark:border-gray-700 "
            >
              <div className="flex flex-col justify-center items-center text-center">
                <h5 className="mb-2 text-2xl font-bold tracking-tight text-black">
                  How do I report a fraud case?
                </h5>
                <p className="mb-3 font-normal text-gray-500">
                  Reporting a fraud case with Rapid Trace Recovery is easy and
                  secure. Click the "Report A Fraud Case" button on our website
                  to be redirected to our business WhatsApp. There, Lucas
                  Davidson, our ethical hacker, will assist you in starting your
                  case and gathering all necessary information for a swift
                  recovery.
                </p>
              </div>
            </div>
          </div>

         
         <Intro/>
        <Achieve/>
        <Work/>
        <Cta/>
        <Team/>
        </main>
      </div>
    </>
  );
};

export default Home;
