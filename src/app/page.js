"use client";
import Image from "next/image";
import HomePage from "@/components/HomePage/HomePage";
import Lenis from "@studio-freight/lenis";
import { useEffect, useState } from "react";
import { useSpring } from "framer-motion";
import Footer from "@/components/HomePage/Footer";
const homeImages = [
  {
    name: "image0",
    handle: "0",
    url:''
  },
  {
    name: "image1",
    handle: "1",
    url:''
  },
  {
    name: "image2",
    handle: "2",
    url:''
  },
  {
    name: "image3",
    handle: "3",
    url:''
  },
  {
    name: "image4",
    handle: "4",
    url:''
  },
  {
    name: "image5",
    handle: "5",
    url:''
  },
  {
    name: "image6",
    handle: "6",
    url:''
  },
  {
    name: "image7",
    handle: "7",
    url:''
  },
  {
    name: "image8",
    handle: "8",
    url:''
  },
  {
    name: "image9",
    handle: "9",
    url:''
  },
  {
    name: "image10",
    handle: "10",
    url:''
  },
  {
    name: "image11",
    handle: "11",
    url:''
  },
  {
    name: "image12",
    handle: "12",
    url:''
  },
  {
    name: "image13",
    handle: "13",
    url:''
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
      <main onMouseMove={mouseMove}>
        {homeImages.map(({ handle, url }, i) => {
          return (
            <HomePage mousePosition={mousePosition} handle={handle} key={i} url={url}/>
          );
        })}
      </main>
      <Footer />
    </div>
  );
}
