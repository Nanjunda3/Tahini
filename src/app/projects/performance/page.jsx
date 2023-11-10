import React from "react";
import data from "../data.json";
import Link from "next/link";
import Image from "next/image";

const page = () => {
  const projects = data[10];
  const projectsD = projects.images;
  return (
    <div>
      {/* <Link href='/projects'>projects</Link>
        <h2>{projects.details.industry}</h2>
        <p>{projects.projectname}</p> */}
      <div className="w-screen md:w-screen">
        <h1 className="xl:text-[30px] text-[20px] px-8 text-[#8D8383] font-bold text-center my-[16px] md:mt-[60px]">
          {projects.projectname}
        </h1>
        <div className="flex flex-col items-center justify-center w-screen xl:flex-row xl:justify-center xl:items-center xl:gap-10 md:mt-12">
          <div className="text-center w-80 md:w-96">
            <p className="font-bold">
              <span className="font-normal">
                {" "}
                {projects.details.finalengagement}
              </span>
            </p>
          </div>
        </div>
        <div className="flex items-center justify-center mt-10">
          {projectsD.map((item) => {
            return (
              //   <Image
              //     src={`/images/PBottomImg/img${index + 1}/${item}.png`}
              //     height={550}
              //     width={550}
              //   />
              <div key={item.id} className="w-[400px]  md:justify-center">
                <Image
                  // Use index as the key for the Image components
                  src={`/PBottomImg/img11/p1.png`} // Concatenate subfolder name
                  height={550}
                  width={550}
                  className="my-4 mx-auto md:justify-center md:w-[700px]"
                />{" "}
                <div className="mt-16 md:justify-center md:items-center w-[400px]">
                    <h2 className="text-center">OUR CLIENTELE</h2>
                  {item.urls.map((url, index) => (
                    <Image
                      key={index} // Use index as the key for the Image components
                      src={`/PBottomImg/${url}`} // Concatenate subfolder name
                      height={550}
                      width={550}
                      className="my-4 "
                    />
                  ))}
                </div>
              </div>
            );
          })}
          {/* <Image
            src={`/images/PBottomImg/img1/1.png`}
            height={550}
            width={550}
          /> */}
        </div>
      </div>
    </div>
  );
};

export default page;
