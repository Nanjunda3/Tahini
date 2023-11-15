// "use client";
// import Image from "next/image";
// import Head from "next/head";
// import Link from "next/link";
// import { useState } from "react";
// import LogoTahini from "../../../public/images/logo-tahini.png";
// import INDLogo from "../../../public/images/ind.png";
// import FLG1Logo from "../../../public/images/flag2.png";
// import FLG2Logo from "../../../public/images/flag3.png";
// import Popup from 'reactjs-popup';
// import styles from "./style.module.scss";
// import { hover } from "@testing-library/user-event/dist/hover";


// const Mail = "/images/mail1.png";
// const Pin = "/images/mappin1.png";

// export default function Navbar() {
//   const [navbar, setNavbar] = useState(false);


//   return (
//     <div>

//       <nav className="w-screen bg-[#181615]">

//         <div className="justify-between px-4 w-screen lg:w-screen md:items-center md:flex md:px-8 font-[Inter]">
//           <div>
//             <div className="flex items-center w-full justify-between py-3 md:py-5 md:block font-[Inter]">
//               <a href="/">
//                 <Image
//                   src={LogoTahini}
//                   width={120}
//                   height={120}
//                   alt="Picture of the author"
//                 />
//               </a>
//               <div className="md:hidden">
//                 <button
//                   className="p-2 text-gray-700 rounded-md outline-none focus:border-gray-400 focus:border"
//                   onClick={() => setNavbar(!navbar)}
//                 >
//                   {navbar ? (
//                     <svg
//                       xmlns="http://www.w3.org/2000/svg"
//                       className="w-6 h-6 text-[#29ADE3]"
//                       viewBox="0 0 20 20"
//                       fill="currentColor"
//                     >
//                       <path
//                         fillRule="evenodd"
//                         d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
//                         clipRule="evenodd"
//                       />
//                     </svg>
//                   ) : (
//                     <svg
//                       xmlns="http://www.w3.org/2000/svg"
//                       className="w-6 h-6 text-[#29ADE3]"
//                       fill="none"
//                       viewBox="0 0 24 24"
//                       stroke="currentColor"
//                       strokeWidth={2}
//                     >
//                       <path
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         d="M4 6h16M4 12h16M4 18h16"
//                       />
//                     </svg>
//                   )}
//                 </button>

//               </div>
//             </div>
//           </div>
//           <div>
//             <div
//               className={`flex-1 justify-self-center pb-3 mt-8 md:block md:pb-0 md:mt-0 ${navbar ? "block" : "hidden"
//                 }`}
//             >
//               <ul className="items-center justify-between space-y-8 lg:gap-9 md:flex md:space-x-6 md:space-y-0">
//                 <li className="text-[#29ADE3] font-semibold">
//                   <Link legacyBehavior href="/">
//                     <a className="font-[Inter]">HOME</a>
//                   </Link>
//                 </li>
//                 <li className="text-[#29ADE3] font-semibold">
//                   <Link legacyBehavior href="/about">
//                     <a className="font-[Inter]">ABOUT</a>
//                   </Link>
//                 </li>
//                 <li className="text-[#29ADE3] font-semibold">
//                   <Link legacyBehavior href="/teams">
//                     <a className="font-[Inter]">TEAM</a>
//                   </Link>
//                 </li>



//               </ul>
//             </div>
//           </div>

//           <div className="hidden gap-4 xl:flex xl:justify-between">
//             {/* 1st popup */}
//             <Popup 
//             className={styles.popup}
//               contentStyle={{width:"400px", marginLeft:"0px"}}
//               // position={"bottom center"}
//               on={hover}
//               trigger={
//                 <Image
//                   src={INDLogo}
//                   width={40}
//                   height={40}
//                   alt="flag2"
//                 />
//               }
//             >
//               <div className="w-[60%] h-full bg-[#E6E6E6] text-black  rounded-md m-10   p-2">

//                 <p className="ml-[28px]">Tahini Creative Labs LLP</p>
//                 <div className="flex items-center gap-2 mb-2">
//                   <Image src={Mail} width={20} height={20} alt="indImage" />
//                   <a className="text-[#29ADE3] cursor-pointer underline text-left">
//                     deepti@tahinigroup.com
//                   </a>
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <Image src={Pin} width={35} height={35} alt="indImage" className="my-3" />
//                   <p className="text-left">HD279, 43, WeWork Galaxy, Residency Road
//                     Bengaluru, 560025</p>
//                 </div>
//               </div>
//             </Popup>
//             {/* 2nd popup */}
//             <Popup
//             //  contentStyle={{width:"300px", marginLeft:"0px"}}
//               // position={"bottom right"}
//               trigger={

//                 <Image
//                   src={FLG1Logo}
//                   width={40}
//                   height={40}
//                   alt="flag1"
            
//                 />
//               }
//             >
//               <div className="w-[80%] h-36 bg-[#E6E6E6] text-black  rounded-md m-10 p-2">

//                 <p className="ml-[28px]">Tahini Novus Labs LLC</p>
//                 <div className="flex items-center gap-2 mb-2">
//                   <Image src={Mail} width={20} height={20} alt="indImage" />
//                   <a className="text-[#29ADE3] cursor-pointer underline text-left">
//                     sanchita@tahinigroup.com
//                   </a>
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <Image src={Pin} width={35} height={35} alt="indImage" className="my-3" style={{ width: "23px", height: "27px" }} />
//                   <p className="text-left">Dubai Hills, Dubai, UAE</p>
//                 </div>
//               </div>
//             </Popup>
//             {/* 3rd popup */}
//             <Popup
//               position={"bottom center"}
//               trigger={
//                 <Image
//                   src={FLG2Logo}
//                   width={40}
//                   height={40}
//                   alt="flag3"
                  
//                 />
//               }
//             >
//               <div className="w-[80%] h-36 bg-[#E6E6E6] text-black rounded-md m-10 p-2">

//                 <p className="ml-[28px]">Tahini Pte Ltd</p>
//                 <div className="flex items-center gap-2 mb-2">
//                   <Image src={Mail} width={20} height={20} alt="indImage" />
//                   <a className="text-[#29ADE3] cursor-pointer underline text-left">
//                     nipun@tahinigroup.com
//                   </a>
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <Image src={Pin} width={35} height={35} alt="indImage" className="my-3" />
//                   <p className="text-left">111 North Bridge Road
//                     #23-05 Peninsula Plaza
//                     Singapore - 179098</p>
//                 </div>
//               </div>

//             </Popup>
//           </div>


//         </div>

//       </nav>

      

   
      
//     </div>
//   );
// }



"use client";
import Image from "next/image";
import Head from "next/head";
import Link from "next/link";
import { useState } from "react";
import LogoTahini from "../../../public/images/logo-tahini.png";
import INDLogo from "../../../public/images/ind.png";
import FLG1Logo from "../../../public/images/flag2.png";
import FLG2Logo from "../../../public/images/flag3.png";


const Mail = "/images/mail1.png";
const Pin = "/images/mappin1.png";

export default function Navbar() {
  const [navbar, setNavbar] = useState(false);
  const [selectedFlag, setSelectedFlag] = useState(null);

  const handleFlagClick = (flag) => {
    console.log("Clicked flag:", flag);
    setSelectedFlag(flag === selectedFlag ? null : flag);
  };

  return (
    <div>

      <nav className="w-screen bg-[#181615]">

        <div className="justify-between px-4 w-screen lg:w-screen md:items-center md:flex md:px-8 font-[Inter]">
          <div>
            <div className="flex items-center w-full justify-between py-3 md:py-5 md:block font-[Inter]">
              <a href="/">
                <Image
                  src={LogoTahini}
                  width={120}
                  height={120}
                  alt="Picture of the author"
                />
              </a>
              <div className="md:hidden">
                <button
                  className="p-2 text-gray-700 rounded-md outline-none focus:border-gray-400 focus:border"
                  onClick={() => setNavbar(!navbar)}
                >
                  {navbar ? (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-6 h-6 text-[#29ADE3]"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                        clipRule="evenodd"
                      />
                    </svg>
                  ) : (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-6 h-6 text-[#29ADE3]"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4 6h16M4 12h16M4 18h16"
                      />
                    </svg>
                  )}
                </button>

              </div>
            </div>
          </div>
          <div>
            <div
              className={`flex-1 justify-self-center pb-3 mt-8 md:block md:pb-0 md:mt-0 ${navbar ? "block" : "hidden"
                }`}
            >
              <ul className="items-center justify-between space-y-8 lg:gap-9 md:flex md:space-x-6 md:space-y-0">
                <li className="text-[#29ADE3] font-semibold">
                  <Link legacyBehavior href="/">
                    <a className="font-[Inter]">HOME</a>
                  </Link>
                </li>
                <li className="text-[#29ADE3] font-semibold">
                  <Link legacyBehavior href="/about">
                    <a className="font-[Inter]">ABOUT</a>
                  </Link>
                </li>
                <li className="text-[#29ADE3] font-semibold">
                  <Link legacyBehavior href="/teams">
                    <a className="font-[Inter]">TEAM</a>
                  </Link>
                </li>



              </ul>
            </div>
          </div>

          <div className="hidden gap-4 xl:flex xl:justify-between">
            <Image
              src={INDLogo}
              width={40}
              height={40}
              alt="flag2"
              onMouseEnter={() => handleFlagClick("IND")}
              onMouseLeave={() => handleFlagClick(null)}
            />
            <Image
              src={FLG1Logo}
              width={40}
              height={40}
              alt="flag1"
              onMouseEnter={() => handleFlagClick("Map1")}
              onMouseLeave={() => handleFlagClick(null)}
            />
            <Image
              src={FLG2Logo}
              width={40}
              height={40}
              alt="flag3"
              onMouseEnter={() => handleFlagClick("Map2")}
              onMouseLeave={() => handleFlagClick(null)}
            />
          </div>



        </div>

      </nav>

      <div className="absolute right-0 z-50 flex justify-end w-[1800px]">
        {selectedFlag === "IND" && (
          <div className="w-[15%] h-36 bg-[#E6E6E6] text-black  rounded-md m-10 p-2">

            <p className="ml-[28px]">Tahini Creative Labs LLP</p>
            <div className="flex items-center gap-2 mb-2">
              <Image src={Mail} width={20} height={20} alt="indImage" />
              <a className="text-[#29ADE3] cursor-pointer underline text-left">
                deepti@tahinigroup.com
              </a>
            </div>
            <div className="flex items-center gap-2">
              <Image src={Pin} width={35} height={35} alt="indImage" className="my-3" />
              <p className="text-left">HD279, 43, WeWork Galaxy, Residency Road
                Bengaluru, 560025</p>
            </div>
          </div>
        )}

        {selectedFlag === "Map1" && (
          <div className="w-[15%] h-36 bg-[#E6E6E6] text-black  rounded-md m-10 p-2">

            <p className="ml-[28px]">Tahini Novus Labs LLC</p>
            <div className="flex items-center gap-2 mb-2">
              <Image src={Mail} width={20} height={20} alt="indImage" />
              <a className="text-[#29ADE3] cursor-pointer underline text-left">
                sanchita@tahinigroup.com
              </a>
            </div>
            <div className="flex items-center gap-2">
              <Image src={Pin} width={35} height={35} alt="indImage" className="my-3" style={{ width: "23px", height: "27px" }} />
              <p className="text-left">Dubai Hills, Dubai, UAE</p>
            </div>
          </div>
        )}

        {selectedFlag === "Map2" && (
          <div className="w-[15%] h-36 bg-[#E6E6E6] text-black rounded-md m-10 p-2">

            <p className="ml-[28px]">Tahini Pte Ltd</p>
            <div className="flex items-center gap-2 mb-2">
              <Image src={Mail} width={20} height={20} alt="indImage" />
              <a className="text-[#29ADE3] cursor-pointer underline text-left">
                nipun@tahinigroup.com
              </a>
            </div>
            <div className="flex items-center gap-2">
              <Image src={Pin} width={35} height={35} alt="indImage" className="my-3" />
              <p className="text-left">111 North Bridge Road
                #23-05 Peninsula Plaza
                Singapore - 179098</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
