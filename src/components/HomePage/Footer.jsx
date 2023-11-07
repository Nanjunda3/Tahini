
"use client"
import React from "react";
import Image from "next/image";
import { useState, useEffect } from 'react';
import IMGL1 from "../../../public/images/insta.png"
import IMGL2 from "../../../public/images/lin.png"
const IND = "/images/ind.png";
const Map1 = "/images/flag2.png";
const Map2 = "/images/flag3.png";

const Mail = "/images/mail.png";
const Pin = "/images/mappin.png";

import ContactUs from "@/components/ContatctUs";

const Footer = () => {
  const [isContactVisible, setIsContactVisible] = useState(true);

  useEffect(() => {
    // List of page paths where you want to hide the ContactUs component
    const pagesToHideContact = ['/about', '/teams'];

    // Your condition to hide or unhide the ContactUs component based on the current page
    const isPageToHide = pagesToHideContact.includes(window.location.pathname);
    setIsContactVisible(!isPageToHide);
  }, []);

  
  return (
    <>{isContactVisible && (
      <div className="">
        <ContactUs isHome={true} />
      </div>
    )}
      <div className="mt-20 mb-8" >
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
            placeholder="WHAT WOULD YOU LIKE TO KNOW MORE ABOUT" />
        </div>
        <div className="flex justify-center gap-4 mx-6 mt-4 xl:w-screen xl:justify-center md:justify-center">
          <Image
            src={IMGL1}
            width={26}
            height={26}
            alt="Picture of the author" />
          <Image
            src={IMGL2}
            width={26}
            height={26}
            alt="Picture of the author" />
        </div>
      </div></>
  );
};

export default Footer;

