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
      <h1 className="my-16 text-3xl font-semibold text-center">CONTACT US</h1>

      <div className="flex justify-center items-center w-[1100px] flex-col xl:flex-row gap-8">

        {/* 1st */}
        <div className="w-[24%]">
          <div className="mb-4">
          <Image src={IND} width={60} height={60} alt="indImage" />
          </div>
          <p>Tahini Creative Labs LLP</p>
          <div className="flex items-center gap-2 mb-2">
            <Image src={Mail} width={20} height={20} alt="indImage"/>
            <a className="cursor-pointer text-[#29ADE3] underline">
              deepti@tahinigroup.com
            </a>
          </div>
          <div className="flex items-start gap-2">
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
          <div className="flex items-center gap-2 mb-2">
            <Image src={Mail} width={20} height={20} alt="indImage" />
            <a className="text-[#29ADE3]cursor-pointer underline">
              deepti@tahinigroup.com
            </a>
          </div>
          <div className="flex items-start gap-2">
            <Image src={Pin} width={35} height={35} alt="indImage" className="my-3" />
            <p>
              D401 Mantri Espana Bellandur ORR Bangalore 560103 Karnataka, India
            </p>
          </div>
        </div>

        {/* 3rd */}
        <div className="w-[24%]">
          <div className="flex items-center mb-4">
              <Image src={Map2} width={60} height={60} alt="indImage"/>
          </div>
          <p>Tahini Creative Labs LLP</p>
          <div className="flex items-center gap-2 mb-2">
            <Image src={Mail} width={20} height={20} alt="indImage" />
            <a className="text-[#29ADE3] cursor-pointer underline">
              deepti@tahinigroup.com
            </a>
          </div>
          <div className="flex items-start gap-2">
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
