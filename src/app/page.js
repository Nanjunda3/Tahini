"use client";
import Image from "next/image";
import HomePage from "@/components/HomePage/HomePage";
import Lenis from "@studio-freight/lenis";
import { useEffect, useState } from "react";
import { useSpring } from "framer-motion";
import ContactUs from "@/components/ContatctUs";
import Footer from "@/components/HomePage/Footer";
import Navbar from "@/components/HomePage/Navbar";
const homeImages = [
  {
    name: "image0",
    handle: "0",
    url:'/projects/juhi'
  },
  {
    name: "image1",
    handle: "1",
    url:'/projects/arshavi'
  },
  {
    name: "image2",
    handle: "2",
    url:'/projects/puma'
  },
  {
    name: "image3",
    handle: "3",
    url:'/projects/gabbar'
  },
  {
    name: "image4",
    handle: "4",
    url:'/projects/karda'
  },
  {
    name: "image5",
    handle: "5",
    url:'/projects/g20'
  },
  {
    name: "image6",
    handle: "6",
    url:'/projects/vrkp'
  },
  {
    name: "image7",
    handle: "7",
    url:'/projects/falcons'
  },
  {
    name: "image15",
    handle: "8",
    url:'/projects/cgi'
  },
  {
    name: "image9",
    handle: "9",
    url:'/projects/vinworld'
  },
  {
    name: "image10",
    handle: "10",
    url:'/projects/performance'
  },
  {
    name: "image11",
    handle: "11",
    url:'/projects/banerji'
  },
  {
    name: "image12",
    handle: "12",
    url:'/projects/aadya'
  },
  {
    name: "image13",
    handle: "13",
    url:'/projects/social'
  },
  {
    name: "image8",
    handle: "14",
    url:'/projects/syan'
  },
];




export default function Home() {
  // const [mousePosition, setMousePosition] = useState({x:0, y:0})

  const spring = {
    stiffness: 150,
    damping: 15,
    mass: 0.1,
  };

  const mousePosition = {
    x: useSpring(0, spring),
    y: useSpring(0, spring),
  };

  useEffect(() => {
    const lenis = new Lenis();

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
  }, []);

  const mouseMove = (e) => {
    const { clientX, clientY } = e;
    const targetX = clientX - (window.innerWidth / 2) * 0.2;
    const targetY = clientY - (window.innerWidth / 2) * 0.2;
    mousePosition.x.set(targetX);
    mousePosition.y.set(targetY);
  };

  return (
    <div>
      <Navbar />
      <main onMouseMove={mouseMove}>
        {homeImages.map(({ handle, url }, i) => {
          return (
            <HomePage mousePosition={mousePosition} handle={handle} key={i} url={url}/>
          );
        })}
         
      </main>
      <ContactUs isHome={true} />
      <Footer />
    </div>
  );
}
