import React from 'react'
import data from './data.json'
import Image from 'next/image'
// import ContactUs from '../../components/ContactUs/ContactUs'
// import LipAniamtion from '@/components/LipAnimation/LipAniamtion'
import ContactUs from "@/components/ContatctUs";
import Footer from '@/components/HomePage/Footer';
import Navbar from '@/components/HomePage/Navbar';

const page = () => {
    const lipsData = data.lips
    const aboutTextData = data.aboutText
    const creativeSuiteData = data.creativeSuite
    return (
        <div>
            <>

                <Navbar />
                <div className="flex items-center justify-center mt-10 h-96 w-screen">
                    {/* <Image
                        src={`/images/lips.png`}
                        alt={lipsData.name}
                        width={250}
                        height={250}
                    /> */}

                    {/* <LipAniamtion /> */}
                </div>
                <div className="mx-6 text-justify mt-6 md:w-[44%] md:mx-auto">
                    <p>{aboutTextData}</p>
                </div>
                <div className="mt-8">
                    <h2 className='text-[30px] text-[#8D8383] font-bold text-center my-[16px]'>OUR CREATIVE SUITE</h2>
                    <div className="flex flex-wrap w-screen md:w-[48%] md:mx-auto px-14 mt-8 flex-row justify-center gap-6 items-center">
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
                <div className='mt-8'>
                    <ContactUs isHome={false} />
                </div>
                <div>
                    <Footer />
                </div>
            </>
        </div>
    )
}

export default page