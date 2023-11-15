
"use client"
import axios from 'axios';
import React from "react";
import Image from "next/image";
import { useState, useEffect, useRef } from 'react';
import emailjs from '@emailjs/browser';
import IMGL1 from "../../../public/images/insta.png";
import IMGL2 from "../../../public/images/lin.png";
const IND = "/images/ind.png";
const Map1 = "/images/flag2.png";
const Map2 = "/images/flag3.png";

const Mail = "/images/mail.png";
const Pin = "/images/mappin.png";

// import ContactUs from "@/components/ContatctUs";

const Footer = () => {

  const form = useRef();
  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm('service_m85arud', 'template_wvgvvwk', form.current, 'tEnyE8gKCC0cdrO7B')
      .then((result) => {
        console.log(result.text);
      }, (error) => {
        console.log(error.text);
      });
  };


  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post('/HomePage/submitForm', formData);
      console.log(response.data);
    } catch (error) {
      console.error(error);
    }
  };


  return (
    <div>
    <form ref={form} onSubmit={sendEmail}>
      <div className="w-full pb-10 mt-20 " >
        <div className="items-center justify-center w-full">
          <h1 className="lg:text-4xl text-center sm:text-xs font-bold text-white font-[Inter] ">NOT SURE HOW TO GET STARTED? LET US GET YOU HERE</h1></div>
        <div className="flex flex-col items-center justify-center gap-2 mt-6 ">
          <div className="flex flex-col items-center justify-center gap-2 xl:flex-row">
            <input className="w-[330px] lg:w-[680px] h-16 px-4 text-white bg-[#000] border border-gray-400 font-[Inter] text-center lg:text-left" type="text" placeholder="NAME" name='name'

            />
            <input className="  w-[330px] lg:w-[680px] lg:text-left h-16 px-4 text-white bg-[#000] border border-gray-400 font-[Inter] text-center" type="text" placeholder="MOBILE"

            />
          </div>
          <input className=" xl:w-[1370px] lg:w-[1370px] w-[330px] h-16 px-4 text-white bg-[#000] border border-gray-400 font-[Inter] text-center lg:text-left" type="email" placeholder="EMAIL" name='email'

          />
          <input
            className=" xl:w-[1370px] w-[330px] lg:w-[1370px] h-16 px-4 text-white bg-[#000] border border-gray-400 font-[Inter]"
            type="text"
            placeholder="WHAT WOULD YOU LIKE TO KNOW MORE ABOUT"

          />
        </div>
        <div className="flex justify-center gap-4 mx-6 mt-6 xl:w-screen xl:justify-center md:justify-center">
        <input type="submit" value="Send" className='bg-blue-700' />
        </div>


        
        </div>
        </form>
        <div className="flex justify-center gap-4 mx-6 mt-4 xl:w-screen xl:justify-center md:justify-center">
          <Image
            src={IMGL1}
            width={56}
            height={56}
            alt="Picture of the author"
          />
          <Image
            src={IMGL2}
            width={56}
            height={56}
            alt="Picture of the author" />
      </div>
   
    </div>
  );
};

export default Footer;

