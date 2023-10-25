"use client";
import Image from "next/image";
import Head from "next/head";
import Link from "next/link";
import { useState } from "react";
import LogoTahini from "../../../public/images/logo-tahini.png";
import INDLogo from "../../../public/images/ind.png";
import FLG1Logo from "../../../public/images/flag2.png";
import FLG2Logo from "../../../public/images/flag3.png";

export default function Navbar() {
  const [navbar, setNavbar] = useState(false);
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
              className={`flex-1 justify-self-center pb-3 mt-8 md:block md:pb-0 md:mt-0 ${
                navbar ? "block" : "hidden"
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
          <div className="hidden xl:flex xl:justify-between gap-4">
            <Image src={INDLogo} width={40} height={40} alt="flag2" />
            <Image src={FLG1Logo} width={40} height={40} alt="flag1" />
            <Image src={FLG2Logo} width={40} height={40} alt="flag3" />
          </div>
        </div>
      </nav>
    </div>
  );
}
