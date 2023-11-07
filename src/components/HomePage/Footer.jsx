import React from "react";
import Image from "next/image";

import IMGL1 from "../../../public/images/insta.png"
import IMGL2 from "../../../public/images/lin.png"

const Footer = () => {
  return (
    <div className="mt-20 mb-8">
     <div>
      
     </div>
      <h1 className="text-2xl text-center font-bold text-white font-[Inter]">NOT SURE HOW TO GET STARTED? LET US GET YOU HERE</h1>
      <div className="flex flex-col items-center justify-center gap-2 mt-6">
        <div className="flex flex-col items-center justify-center gap-2 xl:flex-row">
          <input className="w-[330px] h-11 px-4 text-black bg-[#181615] border border-gray-400 font-[Inter]" type="text" placeholder="NAME" />
          <input className="w-[330px] h-11 px-4 text-black bg-[#181615] border border-gray-400 font-[Inter]" type="text" placeholder="MOBILE" />
        </div>
        <input className=" xl:w-[670px] w-[330px] h-11 px-4 text-black bg-[#181615] border border-gray-400 font-[Inter]" type="email" placeholder="EMAIL" />
        <input
        className=" xl:w-[670px] w-[330px] h-11 px-4 text-black bg-[#181615] border border-gray-400 font-[Inter]"
          type="text"
          placeholder="WHAT WOULD YOU LIKE TO KNOW MORE ABOUT"
        />
      </div>
      <div className="flex justify-center gap-4 pb-10 mx-6 mt-4 xl:w-screen xl:justify-center md:justify-center" >
        <Image 
        src={IMGL1}
        width={26}
        height={26}
        alt="Picture of the author"
        />
        <Image 
        src={IMGL2}
        width={26}
        height={26}
        alt="Picture of the author"
        />
      </div>
    </div>
  );
};

export default Footer;
