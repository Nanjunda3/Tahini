import React from "react";
import data from "../data.json";
import Link from "next/link";
import Image from "next/image";

const page = () => {
  
  const projects = data[15];
  const projectsD = projects.images;
  return (
    <div>
      {/* <Link href='/projects'>projects</Link>
        <h2>{projects.details.industry}</h2>
        <p>{projects.projectname}</p> */}
      <div className="w-screen">
        <h1 className="xl:text-[30px] text-[20px] md:text-[25px] px-8 text-[#8D8383] font-bold text-center my-[16px]  md:mt-[60px]">
          {projects.projectname}
        </h1>
        <div className="flex flex-col items-center justify-center w-screen xl:flex-row xl:justify-center xl:items-center xl:gap-10 md:justify-center md:items-center md:mt-12 md:flex-row md:gap-10 ">
          <div className="my-5 md:w-96">
            <Image
              src={`/images/projectsLogo/${projects.image}.png`}
              width={250}
              height={250}
              className="md:w-[450px] md:h-[200px]"
            />
          </div>

          <div className="w-80 md:text-[14px] md:h-[150px]">
            <p className="font-bold">
              Client Name:
              <span className="font-normal">
                {" "}
                {projects.details.clientname}
              </span>
            </p>
            <p className="font-bold">
              Partner:
              <span className="font-normal"> {projects.details.partner}</span>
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
        <div className="flex items-center justify-center mt-10">
          {projectsD.map((item) => {
            return (
              //   <Image
              //     src={`/images/PBottomImg/img${index + 1}/${item}.png`}
              //     height={550}
              //     width={550}
              //   />
              <div key={item.id} className="w-[300px] md:w-[700px]">
                {" "}
                {item.urls.map((url, index) => (
                  // <Image
                  //   key={index} // Use index as the key for the Image components
                  //   src={`/PBottomImg/${url}`} // Concatenate subfolder name
                  //   height={550}
                  //   width={550}
                  //   className="my-4 md:w-[700px]"
                  // />
                  <video 
                  
                    key={index} // Use index as the key for the Image components
                    src={`/PBottomImg/${url}`} // Concatenate subfolder name
                   
                    className="my-4"
                    autoPlay loop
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
