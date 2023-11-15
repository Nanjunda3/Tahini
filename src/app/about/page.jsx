"use client";
import React from 'react'
import "./about.css";
import data from './data.json'
import Image from 'next/image'
import { useRef, useEffect, useState } from 'react';
import ContactUs from "@/components/ContatctUs";
import Footer from '@/components/HomePage/Footer';
import Navbar from '@/components/HomePage/Navbar';
import Head from 'next/head';
import * as THREE from 'three';




const AboutPage = () => {
    useEffect(() => {
        // Three.js code
        if (typeof window !== 'undefined') {
            // Your Three.js code here...
        }

    }, []); // Empty dependency array ensures useEffect runs once after initial render

    const lipsData = data.lips;
    const aboutTextData = data.aboutText;
    const creativeSuiteData = data.creativeSuite;



const page = () => {
    // const scrollContainerRef = useRef(null);

    // const handleWheel = (e) => {
    //   const scrollContainer = scrollContainerRef.current;

    //   if (scrollContainer) {
    //     // Increase the scroll speed
    //     scrollContainer.scrollTop += e.deltaY * 1.1;

    //     // Prevent the default scroll behavior
    //     e.preventDefault();
    //   }
    // };
    const lipsData = data.lips
    const aboutTextData_1 = data.aboutText_1
    const aboutTextData_2 = data.aboutText_2
    const creativeSuiteData = data.creativeSuite;
    const servData = data.service;

    return (
        <div class="support-scrollsnap justify-center item-center">
            <Navbar />
            <div className="overflow-auto scroll-container" >
                <div className='sticky-background'>

                <div id='scroll-area' className="flex items-center justify-center w-screen mt-10 scroll-area flip-vertical">
                    <div >
                        <h1 className='text-[30px] lg:text-[94px] md:text-[65px] text-white font-bold text-center my-[16px]'>OUR SERVICES</h1>
                        {/* Responsive margin applied only for medium screens and above */}
                        <div className="flex flex-wrap justify-center">
                            <div className="w-full gap-8 md:flex md:justify-around">
                                {/* Column 1 */}
                                <div className="flex flex-col mb-4 items-right md:mb-0 ">
                                    <h3 className="lg:text-[24px] sm:text-[15px] text-white text-center  md:text-right lg:text-right my-4">{servData.svc1}</h3>
                                    <h3 className="lg:text-[24px] sm:text-[15px] text-white text-center  md:text-right lg:text-right my-4">{servData.svc3}</h3>
                                    <h3 className="lg:text-[24px] sm:text-[15px] text-white text-center  md:text-right lg:text-right my-4">{servData.svc5}</h3>
                                    <h3 className="lg:text-[24px] sm:text-[15px] text-white text-center  md:text-right lg:text-right my-4">{servData.svc7}</h3>
                                </div>
                                {/* Column 2 */}
                                <div className="flex flex-col mb-4 items-left md:mb-0">
                                    <h4 className="lg:text-[24px] sm:text-[15px] text-white  text-center  md:text-left lg:text-left my-4">{servData.svc2}</h4>
                                    <h4 className="lg:text-[24px] sm:text-[15px] text-white  text-center  md:text-left lg:text-left my-4">{servData.svc4}</h4>
                                    <h4 className="lg:text-[24px] sm:text-[15px] text-white  text-center  md:text-left lg:text-left my-4">{servData.svc6}</h4>
                                    <h4 className="lg:text-[24px] sm:text-[15px] text-white text-center  md:text-left lg:text-left  my-4">{servData.svc8}</h4>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
                <div id='scroll-area' className="flex items-center justify-center scroll-area">

                    <div className="mx-6 mt-6 text-center md:w-3/4 md:mx-auto lg:w-3/4">
                        <p className='lg:text-[32px] md:text-[22px] text-[18px] text-white  my-4'>{aboutTextData_1}</p>
                    </div>


                </div>
                <div id='scroll-area' className="flex items-center justify-center scroll-area">

                    <div className="mx-6 mt-6 text-center md:w-3/4 md:mx-auto lg:w-3/4">
                        <p className='lg:text-[32px] md:text-[22px] text-[18px] text-white  my-4'>{aboutTextData_2}</p>
                    </div>
                </div>
                </div>
                <div id='scroll-area' className="flex items-center justify-center scroll-area">

                    <div style={{ height: "600px"}}>


                        <saction className="">
                            <div className="flex flex-col mt-4 lg:justify-center lg:items-center">

                                <h2 className='text-[30px] text-[#ffffff] font-bold text-center my-[16px]'>OUR CREATIVE SUITE</h2>
                                <div className="flex flex-wrap w-screen md:w-[50%] lg:w-[50%] md:mx-auto px-14 mt-8 flex-row justify-center gap-6 items-center">
                                    {creativeSuiteData.map((item) => (
                                        <div className='justify-center items-center flex w-[50px]'>
                                            <Image
                                                alt={item.name}
                                                src={`/images/socialdp/${item.logoLink}.png`}
                                                width={50}
                                                height={50}
                                            />
                                        </div>
                                    ))}
                                </div>
                            </div>

                        </saction>
                        <section className='mb-4'>
                            <ContactUs isHome={false} />
                        </section>
                    </div>

                </div>
                <div id='scroll-area' className="flex items-center justify-center scroll-area">
                    <Footer />
                </div>

            </div>

        </div>

    )


}
}


export default AboutPage;
