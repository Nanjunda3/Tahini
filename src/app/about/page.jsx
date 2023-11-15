// import React from 'react'
// import data from './data.json'
// import Image from 'next/image'
// import ContactUs from '../../components/ContactUs/ContactUs'
// import LipAniamtion from '@/components/LipAnimation/LipAniamtion'
// import ContactUs from "@/components/ContatctUs";
// import Footer from '@/components/HomePage/Footer';
// import Navbar from '@/components/HomePage/Navbar';


// const page = () => {




//     const lipsData = data.lips
//     const aboutTextData = data.aboutText
//     const creativeSuiteData = data.creativeSuite
//     return (
//         <div>


//                 <Navbar />

//                 <div className="flex items-center justify-center w-screen mt-10 h-96">

//                 </div>
//                 <div className="mx-6 text-justify mt-6 md:w-[44%] md:mx-auto">
//                     <p>{aboutTextData}</p>
//                 </div>
//                 <div className="mt-8">
//                     <h2 className='text-[30px] text-[#8D8383] font-bold text-center my-[16px]'>OUR CREATIVE SUITE</h2>
//                     <div className="flex flex-wrap w-screen md:w-[48%] md:mx-auto px-14 mt-8 flex-row justify-center gap-6 items-center">
//                         {creativeSuiteData.map((item) => (
//                             <div className='justify-center items-center flex w-[50px]'>
//                                 <Image
//                                     alt={item.name}
//                                     src={`/images/socialdp/${item.logoLink}.png`}
//                                     width={50}
//                                     height={50}
//                                 />
//                             </div>
//                         ))}
//                     </div>
//                 </div>
//                 <div className='mt-8'>
//                     <ContactUs isHome={false} />
//                 </div>
//                 <div>
//                     <Footer />
//                 </div>

//         </div>
//     )
// }

// export default page


// about.jsx
"use client"
import React from 'react';
import { useEffect } from 'react';
import data from './data.json';
import Image from 'next/image';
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



    return (
        <div >
            <Head>
                <title>{aboutTextData[1].text}</title>
            </Head>

            <div id="container">
                <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r73/three.min.js"></script>
                <script src="https://cdn.rawgit.com/chandlerprall/ThreeCSG/master/ThreeCSG.js"></script>
                <script src="https://cdn.rawgit.com/mrdoob/three.js/blob/rotateAroundWorldAxis/examples/js/controls/OrbitControls.js"></script>
                <script src="https://cdn.rawgit.com/sole/tween.js/master/src/Tween.js"></script>
                <script src="https://unpkg.com/scrollreveal"></script>
                <script type="text/javascript" src="/static/static.js"></script>
            </div>

            {/* <Head>
                <script src="https://cdn.rawgit.com/chandlerprall/ThreeCSG/master/ThreeCSG.js"></script>
                <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
                <script src="https://cdn.rawgit.com/mrdoob/three.js/r128/examples/js/controls/OrbitControls.js"></script>
                <script src="https://cdn.rawgit.com/sole/tween.js/master/src/Tween.js"></script>
                <script src="https://unpkg.com/scrollreveal"></script>
            
                <script src="https://cdnjs.cloudflare.com/ajax/libs/threeBSP/1.0.0/threebsp.min.js"></script>
            </Head> */}
            {/* 
            <Navbar />
            <div className="flex items-center justify-center w-screen mt-10 h-96">
            </div>
            <div className="mx-6 text-justify mt-6 md:w-[44%] md:mx-auto">
                <p>{aboutTextData}</p>
            </div>
            <div className="mt-8">
                <h2 className='text-[30px] text-[#8D8383] font-bold text-center my-[16px]'>OUR CREATIVE SUITE</h2>
                <div className="flex flex-wrap w-screen md:w-[48%] md:mx-auto px-14 mt-8 flex-row justify-center gap-6 items-center">
                    {creativeSuiteData.map((item, index) => (
                        <div className='flex items-center justify-center' key={index}>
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
            <div className='mt-8'>
                <ContactUs isHome={false} />
            </div>
            <div>
                <Footer />
            </div> */}

            {/* Add your Three.js container here */}
            {/* <div style={{ maxWidth: '100vw' }} id="container">
                <p style={{ zIndex: 999, position: 'absolute', fontSize: '4em', top: '30%', marginLeft: '2em' }}>
                    WE AUGMENT <br /> INCREDIBLE <br />EXPERIENCES
                </p>
            </div> */}
        </div>
    );
}


export default AboutPage;
