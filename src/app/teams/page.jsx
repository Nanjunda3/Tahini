
import React from "react";
import data from "./data.json";
import Image from "next/image";
import Link from "next/link";
// import DPImages from "@/public/images/IMG";
// import { irish_grover } from "../fonts";


const page = () => {
  const founderData = data.founder;
  const uaeData = data.uae;
  const singaporeData = data.singapore;
  const indiaData = data.india;
  const emaData = data.ema;
  const talentedPartnersData = data.talentedPartners;
  return (
    <div className="w-screen flex items-center justify-center px-[16px] ">
      {/* {founderData.map((item, index) => (
        // <Link href={item.llink} target="_blank" key={index}>
          <div>
            <Image
              src={`/images/${item.img}.png`}
              alt={item.name}
              width={300}
              height={300}
            />
            <p>{item.name}</p>
            <p>{item.about}</p>
          </div>
        // </Link>
      ))} */}

      <div className="w-screen flex items-center justify-center flex-col">
        <div className="">
          <h1 className="text-[30px] text-[#8D8383] font-bold text-center my-[16px]">
            OUR TEAM
          </h1>

          {founderData.map((item, index) => (
            // <Link href={item.llink} target="_blank" key={index}>
            <div>
              <Image
                src={`/images/dp/${item.img}.png`}
                alt={item.name}
                width={250}
                height={250}
              />
              <p>{item.name}</p>
              <p>{item.about}</p>
            </div>
            // </Link>
          ))}
          {/*  */}

          {/* <div>
            <Image
              src="/images/nipun.png"
              alt="images"
              width={250}
              height={250}
            />
            <div className="mt-[6px]">
              <p className="text-[#29ADE3] text-[24px] font-semibold">
                Nipun Kejriwal
              </p>
              <p className="text-[#29ADE3] font-semibold">Founder</p>
            </div>
          </div> */}

        </div>
        <div className="mt-[14px]">
          <h2 className="text-[30px] text-[#8D8383] font-bold text-center my-[16px]">
            UAE
          </h2>
          <div className="md:flex md:flex-row md:gap-8">
          {uaeData.map((item, index) => (
            // <Link href={item.llink} target="_blank" key={index}>
            <div>
              <Image
                src={`/images/dp/${item.img}.png`}
                alt={item.name}
                width={250}
              height={250}
              />
              <p>{item.name}</p>
              <p>{item.about}</p>
            </div>
            // </Link>
          ))}
          </div>
        </div>
        <div className="mt-[14px]">
          <h2 className="text-[30px] text-[#8D8383] font-bold text-center my-[16px]">
            SINGAPORE
          </h2>
          <div className="md:flex md:flex-row md:gap-8">
          {singaporeData.map((item, index) => (
            // <Link href={item.llink} target="_blank" key={index}>
            <div>
              <Image
                src={`/images/dp/${item.img}.png`}
                alt={item.name}
                width={250}
              height={250}
              />
              <p>{item.name}</p>
              <p>{item.about}</p>
            </div>
            // </Link>
          ))}
          </div>
        </div>
        <div className="mt-[14px]">
          <h2 className="text-[30px] text-[#8D8383] font-bold text-center my-[16px]">
            INDIA
          </h2>
          <div className="md:flex md:flex-row md:gap-8 md:flex-wrap md:justify-center">
          {indiaData.map((item, index) => (
            // <Link href={item.llink} target="_blank" key={index}>
            <div>
              <Image
                src={`/images/dp/${item.img}.png`}
                alt={item.name}
                width={250}
                height={250}
              />
              <p>{item.name}</p>
              <p>{item.about}</p>
            </div>
            // </Link>
          ))}
          </div>
        </div>
        <div className="mt-[14px] md:mt-8">
          <h2 className="text-[28px] text-[#8D8383] font-bold text-center my-[16px]">
            EXPERIENTIAL MARKETING & AUGMENTED REALITY
          </h2>
          <div className="md:flex md:flex-row md:gap-8 md:mt-6 md:justify-center flex items-center justify-center flex-col">
          {emaData.map((item, index) => (
            // <Link href={item.llink} target="_blank" key={index}>
            <div>
              <Image
                src={`/images/dp/${item.img}.png`}
                alt={item.name}
                width={250}
              height={250}
              />
              <p>{item.name}</p>
              <p>{item.about}</p>
            </div>
            // </Link>
          ))}
          </div>
        </div>
        <div className="mt-[14px] md:mt-8">
          <h2 className="text-[28px] text-[#8D8383] font-bold text-center my-[16px] md:px-[60px]">
          TALENTED PARTNERS
          </h2>
          <div className="md:grid md:grid-cols-3 md:gap-10 flex items-center justify-center flex-wrap">
          {talentedPartnersData.map((item, index) => (
            // <Link href={item.llink} target="_blank" key={index}>
            <div>
              <Image
                src={`/images/dp/${item.img}.png`}
                alt={item.name}
                width={250}
              height={250}
              />
              <p>{item.name}</p>
              <p>{item.about}</p>
            </div>
            // </Link>
          ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
