import React from "react";
import data from "../data.json";
import Link from "next/link";
import Image from "next/image";

const page = () => {
  
  const projects = data[0];
  const projectsD = projects.images;
  return (
    <div>
      {/* <Link href='/projects'>projects</Link>
        <h2>{projects.details.industry}</h2>
        <p>{projects.projectname}</p> */}
      <div className="w-screen">
        <h1 className="xl:text-[30px] text-[20px] px-8 text-[#8D8383] font-bold text-center my-[16px]">
          {projects.projectname}
        </h1>
        <div className=" w-screen flex flex-col justify-center xl:flex-row items-center xl:justify-center xl:items-center xl:gap-10">
          <div className="my-5">
            <Image
              src={`/images/projectsLogo/${projects.image}.png`}
              width={250}
              height={250}
            />
          </div>

          <div className="w-80">
            <p className="font-bold">
              Client Name:
              <span className="font-normal">
                {" "}
                {projects.details.clientname}
              </span>
            </p>
            <p className="font-bold">
              Industry:
              <span className="font-normal"> {projects.details.industry}</span>
            </p>
            <p className="font-bold">
              Client Brief:
              <span className="font-normal">
                {" "}
                {projects.details.clientbrief}
              </span>
            </p>
            <p className="font-bold">
              Final Engagement:
              <span className="font-normal">
                {" "}
                {projects.details.finalengagement}
              </span>
            </p>
          </div>
        </div>
        <div className="flex justify-center items-center mt-10">
          {projectsD.map((item) => {
            return (
              //   <Image
              //     src={`/images/PBottomImg/img${index + 1}/${item}.png`}
              //     height={550}
              //     width={550}
              //   />
              <div key={item.id} className="w-[300px]">
                {" "}
                {item.urls.map((url, index) => (
                  <Image
                    key={index} // Use index as the key for the Image components
                    src={`/images/PBottomImg/${url}`} // Concatenate subfolder name
                    height={550}
                    width={550}
                    className="my-4"
                  />
                ))}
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
