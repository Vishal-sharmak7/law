import React from "react";
import CountUp from "./CountUp";
import { FaUsers,FaHeart, FaAward } from "react-icons/fa";
import { GoPaperclip } from "react-icons/go";

const Achieve = () => {
  return (
    <>
      <div class=" mt-0   select-none"
      
      >
       <div className="p-20   h-[300px] text-center grid grid-cols-4 gap-8    items-center">
         <div className="flex flex-col items-center select-none">
          <h1 className="text-[6rem] text-blue-600 hover:scale-105 transition-all ease-in ">
            <FaUsers />
          </h1>
          <div className="flex flex-row items-center justify-center select-none ">
            <h1 className="text-[3rem] text-black font-extrabold">$</h1>
            <CountUp
              from={29999756}
              to={30000000}
              separator=","
              direction="up"
              duration={1}
              className="count-up-text text-[3rem] text-black font-extrabold"
            />
          </div>
          <p className="text-black">Crypto Asset Recovery</p>
        </div>

        <div className="flex flex-col items-center justify-center text-center select-none">
          <h1 className="text-[6rem] text-gray-600 hover:scale-105 transition-all ease-in">
            <GoPaperclip />
          </h1>
          <div className="flex flex-row items-center justify-center select-none">
            <CountUp
              from={8320}
              to={8500}
              separator=","
              direction="up"
              duration={1}
              className="count-up-text text-[3rem] text-black font-extrabold"
            />
            <h1 className="text-[3rem] text-black font-extrabold">+</h1>
          </div>
          <p className="text-black">Private Investigations</p>
        </div>

        <div className="flex flex-col items-center justify-center text-center select-none">
          <h1 className="text-[6rem] text-red-600 hover:scale-105 transition-all ease-in">
            <FaHeart />

          </h1>
          <div className="flex flex-row items-center justify-center select-none">
            <CountUp
              from={0}
              to={100}
              separator=","
              direction="up"
              duration={1}
              className="count-up-text text-[3rem] text-black font-extrabold"
            />
            <h1 className="text-[3rem] text-black font-extrabold">%</h1>
          </div>
          <p className="text-black">Client Satisfaction</p>
        </div>

        <div className="flex flex-col items-center justify-center text-center select-none">
          <h1 className="text-[6rem] text-yellow-500 hover:scale-105 transition-all ease-in">
            <FaAward />

          </h1>
          <div className="flex flex-row items-center justify-center select-none">
            <CountUp
              from={0}
              to={50}
              separator=","
              direction="up"
              duration={1}
              className="count-up-text text-[3rem] text-black font-extrabold"
            />
            <h1 className="text-[3rem] text-black font-extrabold">+</h1>
          </div>
          <p className="text-black">Awards Won</p>
        </div>
       </div>
      </div>
    </>
  );
};

export default Achieve;
