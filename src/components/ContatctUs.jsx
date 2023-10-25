import React from "react";
import Image from "next/image";
import Footer from "./HomePage/Footer";

const IND = "/images/ind.png";
const Map1 = "/images/flag2.png";
const Map2 = "/images/flag3.png";

const Mail = "/images/mail.png";
const Pin = "/images/mappin.png";

const ContactUs = () => {
  return (
    <div className="">
      <h1 className="text-center text-3xl font-semibold my-16">CONTACT US</h1>

      <div className="flex justify-center items-center w-[1100px] flex-col xl:flex-row gap-8">

        {/* 1st */}
        <div className="w-[24%]">
          <div className="mb-4">
          <Image src={IND} width={60} height={60} alt="indImage" />
          </div>
          <p>Tahini Creative Labs LLP</p>
          <div className="flex gap-2 items-center mb-2">
            <Image src={Mail} width={20} height={20} alt="indImage"/>
            <a className="cursor-pointer text-[#29ADE3] underline">
              deepti@tahinigroup.com
            </a>
          </div>
          <div className="flex gap-2 items-start">
            <Image src={Pin} width={35} height={35} alt="indImage" />
            <p>
              D401 Mantri Espana Bellandur ORR Bangalore 560103 Karnataka, India
            </p>
          </div>
        </div>

        {/* 2nd */}
        <div className="w-[24%]">
          <div className="mb-4">
          <Image src={Map1} width={60} height={60} alt="indImage"/>
          </div>
          <p>Tahini Creative Labs LLP</p>
          <div className="flex gap-2 items-center mb-2">
            <Image src={Mail} width={20} height={20} alt="indImage" />
            <a className="text-[#29ADE3]cursor-pointer underline">
              deepti@tahinigroup.com
            </a>
          </div>
          <div className="flex gap-2 items-start">
            <Image src={Pin} width={35} height={35} alt="indImage" className="my-3" />
            <p>
              D401 Mantri Espana Bellandur ORR Bangalore 560103 Karnataka, India
            </p>
          </div>
        </div>

        {/* 3rd */}
        <div className="w-[24%]">
          <div className="mb-4 flex items-center">
              <Image src={Map2} width={60} height={60} alt="indImage"/>
          </div>
          <p>Tahini Creative Labs LLP</p>
          <div className="flex gap-2 items-center mb-2">
            <Image src={Mail} width={20} height={20} alt="indImage" />
            <a className="text-[#29ADE3] cursor-pointer underline">
              deepti@tahinigroup.com
            </a>
          </div>
          <div className="flex gap-2 items-start">
            <Image src={Pin} width={35} height={35} alt="indImage" />
            <p>
              D401 Mantri Espana Bellandur ORR Bangalore 560103 Karnataka, India
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
