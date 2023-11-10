//import React, { useEffect } from "react";
import Image from "next/image";
// import Footer from "./HomePage/Footer";

const IND = "/images/ind.png";
const Map1 = "/images/flag2.png";
const Map2 = "/images/flag3.png";

const Mail = "/images/mail.png";
const Pin = "/images/mappin.png";

const ContactUs = ({ isHome = false }) => {

  return (
    
   
    <div className="flex flex-col lg:justify-center lg:items-center">
      <h1 className="w-screen my-16 text-3xl font-semibold text-center" style={{ background: isHome ? "#D9D9D9" : "transparent", color: isHome ? "black" : "white" }}>CONTACT US</h1>

      <div className="flex flex-col items-center justify-center gap-8 xl:flex-row">

          {/* 1st */}
          <div className="w-[50%] lg:w-[20%] lg:pr-4 lg:pl-4">
            <div className="flex flex-col items-center justify-center mb-4 ">
            <Image src={IND} width={60} height={60} alt="indImage" />
            </div>
            <p className="flex flex-col items-center justify-center">Tahini Creative Labs LLP</p>
            <div className="flex items-center gap-2 mb-2">
              <Image src={Mail} width={20} height={20} alt="indImage" />
              <a className="cursor-pointer text-[#29ADE3] underline">
                deepti@tahinigroup.com
              </a>
            </div>
            <div className="flex items-start gap-2">
              <Image src={Pin} width={35} height={35}  alt="indImage" style={{width: "18px", height:"23px" }}/>
              <p>
              HD279, 43, WeWork Galaxy, Residency Road Bengaluru, 560025
              </p>
            </div>
          </div>

          <div className="w-[50%] lg:w-[20%] lg:pr-4 lg:pl-4">
            <div className="flex flex-col items-center justify-center mb-4 ">
            <Image src={Map1} width={60} height={60} alt="indImage" />
            </div>
            <p className="flex flex-col items-center justify-center">Tahini Creative Labs LLP</p>
            <div className="flex items-center gap-2 mb-2">
              <Image src={Mail} width={20} height={20} alt="indImage" />
              <a className="cursor-pointer text-[#29ADE3] underline">
              deepti@tahinigroup.com
              </a>
            </div>
            <div className="flex items-start gap-2">
              <Image src={Pin} width={35} height={35}  alt="indImage" style={{width: "18px", height:"23px" }}/>
              <p className="xl:h-[83px] ">
              Dubai Hills, Dubai, UAE
              </p>
            </div>
          </div>

          {/* 3rd */}
          <div className="w-[50%] lg:w-[20%] lg:pr-4 lg:pl-4">
            <div className="flex flex-col items-center justify-center pl-4 pr-4 mb-4">
                <Image src={Map2} width={60} height={60} alt="indImage"/>     
            </div>
            <p className="flex flex-col items-center justify-center">Tahini Creative Labs LLP</p>
            <div className="flex items-center gap-2 mb-2">
              <Image src={Mail} width={20} height={20} alt="indImage" />
              <a className="text-[#29ADE3] cursor-pointer underline">
                deepti@tahinigroup.com
              </a>
            </div>
            <div className="flex items-start gap-2">
              <Image src={Pin} width={35} height={35} alt="indImage" style={{width: "18px", height:"23px" }}/>
              <p>
              111 North Bridge Road #23-05 Peninsula Plaza Singapore - 179098
              </p>
            </div>
          </div>
        </div>
    </div>
  );
};

export default ContactUs;
