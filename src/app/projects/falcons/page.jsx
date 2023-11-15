// "use client"
// import React, { useRef } from "react";
// import data from "../data.json";
// import Link from "next/link";
// import Image from "next/image";

// const page = () => {

//   const projects = data[5];
//   const projectsD = projects.images;
//   const videoRef = useRef(null);

//   const handleVideoClick = (videoRef) => {
//     if (videoRef.current.paused) {
//       videoRef.current.play();
//     } else {
//       videoRef.current.pause();
//     }
//   };

//   return (
//     <div>

//       <div className="w-screen">
//         <h1 className="xl:text-[30px] text-[20px] md:text-[25px] px-8 text-[#8D8383] font-bold text-center my-[16px] md:mt-[60px]">
//           {projects.projectname}
//         </h1>
//         <div className="flex flex-col items-center justify-center w-screen xl:flex-row xl:justify-center xl:items-center xl:gap-10 md:justify-center md:items-center md:mt-12 md:flex-row ">
//           <div className="my-5 md:w-96">
//             <Image
//               src={`/images/projectsLogo/${projects.image}.png`}
//               width={250}
//               height={350}
//               className="md:w-[350px] md:h-[200px]"
//             />
//           </div>

//           <div className="w-80 md:text-[14px] md:h-[150px]">
//             <p className="font-bold">
//               Client Name:
//               <span className="font-normal">
//                 {" "}
//                 {projects.details.clientname}
//               </span>
//             </p>
//             <p className="font-bold">
//               Industry:
//               <span className="font-normal"> {projects.details.industry}</span>
//             </p>
//             <p className="font-bold">
//               Client Brief:
//               <span className="font-normal">
//                 {" "}
//                 {projects.details.clientbrief}
//               </span>
//             </p>
//             <p className="font-bold">
//               Final Engagement:
//               <span className="font-normal">
//                 {" "}
//                 {projects.details.finalengagement}
//               </span>
//             </p>
//           </div>
//         </div>
//         <div className="flex items-center justify-center mt-10 md:mt-0">
//           {projectsD.map((item) => {
//             return (

//               <div key={item.id} className="w-[300px] md:w-[700px]">
//                 {" "}
//                 {item.urls.map((url, index) => (
//                   <Image
//                     key={index} 
//                     src={`/PBottomImg/${url}`}
//                     height={550}
//                     width={550}
//                     className="my-4 md:w-[700px]"
//                   />

//                 ))}

//                 <Image
//                   // key={index} 
//                   src={`/PBottomImg/img6/1.png`}
//                   height={550}
//                   width={550}
//                   className="my-4 md:w-[700px]"
//                 />


//                 <video
//                 ref={(videoRef) => (this.videoRef = videoRef)}
//                   src={`/PBottomImg/img6/3.mp4`}
//                   height={550}
//                   width={550}
//                   className="my-4 md:w-[700px]"
//                   loop
//                   autoPlay
//                   onClick={() => handleVideoClick(this.videoRef)}
//                 />
//                 <Image
//                   // key={index} 
//                   src={`/PBottomImg/img6/2.png`}
//                   height={550}
//                   width={550}
//                   className="my-4 md:w-[700px]"
//                 />


//               </div>
//             );
//           })}

//         </div>
//       </div>
//     </div>
//   );
// };

// export default page;

"use client"
import React, { useRef, useEffect } from "react";
import data from "../data.json";
import Image from "next/image";

const Page = () => {
  const projects = data[5];
  const projectsD = projects.images;
  const videoRef = useRef(null);

  const handleVideoClick = () => {
    if (videoRef.current.paused) {
      videoRef.current.play();
    } else {
      videoRef.current.pause();
    }
  };
  useEffect(() => {
    videoRef.current.pause();
  }, []);
  return (
    <div>
      <div className="w-screen">
        <h1 className="xl:text-[30px] text-[20px] md:text-[25px] px-8 text-[#8D8383] font-bold text-center my-[16px] md:mt-[60px]">
          {projects.projectname}
        </h1>
        <div className="flex flex-col items-center justify-center w-screen xl:flex-row xl:justify-center xl:items-center xl:gap-10 md:justify-center md:items-center md:mt-12 md:flex-row ">
          <div className="my-5 md:w-96">
            <video
              src={`/images/projectsLogo/${projects.image}.mp4`}
              width={250}
              height={350}
              className="md:w-[350px] md:h-[200px]"
              autoPlay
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
        <div className="flex items-center justify-center mt-10 md:mt-0">
          {projectsD.map((item, index) => (
            <div key={index} className="w-[300px] md:w-[700px]">
              <Image
                src={`/PBottomImg/img6/1.png`}
                height={550}
                width={550}
                className="my-4 md:w-[700px]"
              />

              <video
                ref={videoRef}
                src={`/PBottomImg/img6/3.mp4`}
                height={550}
                width={550}
                className="my-4 md:w-[700px]"
                loop
                autoPlay
                onClick={handleVideoClick}
              />
              <Image
                src={`/PBottomImg/img6/2.png`}
                height={550}
                width={550}
                className="my-4 md:w-[700px]"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Page;
