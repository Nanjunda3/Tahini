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
    // <div className="mt-8 lg:justify-center lg:items-center flex flex-col ">
    //   <h1 className="text-center text-3xl font-semibold my-16 w-screen" style={{ background: isHome ? "#D9D9D9" : "transparent", color: isHome ? "black" : "white" }}>CONTACT US</h1>

    //   <div className="flex justify-center items-center w-[1100px] flex-col xl:flex-row gap-8">

    //     {/* 1st */}
    //     <div className="w-[24%] mb-8">
    //       <div className=" mb-4 items-center justify-center  flex flex-col">
    //         <Image src={IND} width={60} height={60} alt="indImage" />
    //       </div>
    //       <p className="items-center justify-center flex flex-col">Tahini Creative Labs LLP</p>
    //       <div className="flex gap-2 items-center mb-2">
    //         <Image src={Mail} width={20} height={20} alt="indImage" />
    //         <a className="cursor-pointer text-[#29ADE3] underline">
    //           deepti@tahinigroup.com
    //         </a>
    //       </div>
    //       <div className="flex gap-2 items-start">
    //         <Image src={Pin} width={35} height={35} alt="indImage" />
    //         <p>
    //           HD279, 43, WeWork Galaxy, Residency Road Bengaluru, 560025
    //         </p>
    //       </div>
    //     </div>

    //     {/* 2nd */}
    //     <div className="w-[24%] mb-8">
    //       <div className="mb-4 items-center justify-center  flex flex-col  ">
    //         <Image src={Map1} width={60} height={60} alt="indImage" />
    //       </div>
    //       <p className="items-center justify-center flex flex-col">Tahini Creative Labs LLP</p>
    //       <div className="flex gap-2 items-center mb-2">
    //         <Image src={Mail} width={20} height={20} alt="indImage" />
    //         <a className="text-[#29ADE3] cursor-pointer underline">
    //           deepti@tahinigroup.com
    //         </a>
    //       </div>
    //       <div className="flex gap-2 items-start">
    //         <Image src={Pin} width={35} height={35} alt="indImage" />
    //         <p>
    //           Dubai Hills, Dubai, UAE
    //         </p>
    //       </div>
    //     </div>

    //     {/* 3rd */}
    //     <div className="w-[24%] mb-8">
    //       <div className="mb-4 items-center justify-center  flex flex-col">
    //         <Image src={Map2} width={60} height={60} alt="indImage" />

    //       </div>
    //       <p className="items-center justify-center flex flex-col">Tahini Creative Labs LLP</p>
    //       <div className="flex gap-2 items-center mb-2">
    //         <Image src={Mail} width={20} height={20} alt="indImage" />
    //         <a className="text-[#29ADE3] cursor-pointer underline">
    //           deepti@tahinigroup.com
    //         </a>
    //       </div>
    //       <div className="flex gap-2 items-start">
    //         <Image src={Pin} width={35} height={35} alt="indImage" />
    //         <p>
    //           111 North Bridge Road #23-05 Peninsula Plaza Singapore - 179098
    //         </p>
    //       </div>
    //     </div>
    //   </div>
    // </div>
   
    <div className="lg:justify-center lg:items-center flex flex-col">
      <h1 className="text-center text-3xl font-semibold my-16 w-screen" style={{ background: isHome ? "#D9D9D9" : "transparent", color: isHome ? "black" : "white" }}>CONTACT US</h1>

      <div className="flex justify-center items-center  flex-col xl:flex-row gap-8">

          {/* 1st */}
          <div className="w-[50%] lg:w-[20%] lg:pr-4 lg:pl-4">
            <div className=" mb-4 items-center justify-center flex flex-col">
            <Image src={IND} width={60} height={60} alt="indImage" />
            </div>
            <p className="items-center justify-center flex flex-col">Tahini Creative Labs LLP</p>
            <div className="flex gap-2 items-center mb-2">
              <Image src={Mail} width={20} height={20} alt="indImage" />
              <a className="cursor-pointer text-[#29ADE3] underline">
                deepti@tahinigroup.com
              </a>
            </div>
            <div className="flex gap-2 items-start">
              <Image src={Pin} width={35} height={35}  alt="indImage" style={{width: "18px", height:"23px" }}/>
              <p>
              HD279, 43, WeWork Galaxy, Residency Road Bengaluru, 560025
              </p>
            </div>
          </div>

          <div className="w-[50%] lg:w-[20%] lg:pr-4 lg:pl-4">
            <div className=" mb-4 items-center justify-center  flex flex-col">
            <Image src={Map1} width={60} height={60} alt="indImage" />
            </div>
            <p className="items-center justify-center flex flex-col">Tahini Creative Labs LLP</p>
            <div className="flex gap-2 items-center mb-2">
              <Image src={Mail} width={20} height={20} alt="indImage" />
              <a className="cursor-pointer text-[#29ADE3] underline">
              deepti@tahinigroup.com
              </a>
            </div>
            <div className="flex gap-2 items-start">
              <Image src={Pin} width={35} height={35}  alt="indImage" style={{width: "18px", height:"23px" }}/>
              <p className="xl:h-[83px] ">
              Dubai Hills, Dubai, UAE
              </p>
            </div>
          </div>

          {/* 3rd */}
          <div className="w-[50%] lg:w-[20%] lg:pr-4 lg:pl-4">
            <div className="mb-4 pr-4 pl-4 items-center justify-center  flex flex-col">
                <Image src={Map2} width={60} height={60} alt="indImage"/>     
            </div>
            <p className="items-center justify-center flex flex-col">Tahini Creative Labs LLP</p>
            <div className="flex gap-2 items-center mb-2">
              <Image src={Mail} width={20} height={20} alt="indImage" />
              <a className="text-[#29ADE3] cursor-pointer underline">
                deepti@tahinigroup.com
              </a>
            </div>
            <div className="flex gap-2 items-start">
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
