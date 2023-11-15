



"use client";
import { useRef, useEffect, useState } from 'react';
import styles from "./style.module.scss";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";


export default function HomePage({ mousePosition, handle, url }) {
  // console.log('handle is', handle);
  const { x, y } = mousePosition;
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 600);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const centerCursor = isMobile ? { x: '10%', y: '20%' } : { x, y };

  // const isWebM = handle === '6';
  const isWebM = ['2','6', '10'].includes(handle);
  const videoRef = useRef();

  const handleMouseEnter = () => {
    if (videoRef.current) {
      videoRef.current.play();
    }
  };

  const handleMouseLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };
// use this in the div for mouse over and mouse leave 
  // onMouseOver={handleMouseEnter} onMouseLeave={handleMouseLeave}


  return (
    <div className={styles.homeimages}>
      <div className={styles.imageContainer} >
        {isMobile ? (
          <Link href={url}>
            {isWebM ? (
              <video ref={videoRef} className={styles.imgSS} autoPlay loop muted id="videotag">
                <source src={`/img/${handle}/bg.webm`} type="video/webm" />
              </video>
            ) : (
              <Image className={styles.imgSS} src={`/img/${handle}/bg.png`} alt="image" fill />
            )}
          </Link>
        ) : (
          isWebM ? (
            <video ref={videoRef} className={styles.imgSS}  muted id="videotag">
              <source src={`/img/${handle}/bg.webm`} type="video/webm" />
              Your browser does not support the video tag.
            </video>
          ) : (
            <Image className={styles.imgSS} src={`/img/${handle}/bg.png`} alt="image" fill  />
          )
        )}
    
      </div>
      <motion.div className={styles.vignette} style={centerCursor}      
      onMouseOver={handleMouseEnter} 
      onMouseLeave={handleMouseLeave}>
        <div className="w-60">
          <Link href={url}>
            {handle === '9' ? (
              <video ref={videoRef} className={styles.imgSS} autoPlay loop muted id="ctag">
                <source src={`/img/${handle}/c.webm`} type="video/webm" />
              </video>
            ) : (
              <Image src={`/img/${handle}/c.png`} alt="image" fill />
            )}
          </Link>
        </div>
      </motion.div>

     
    </div>
  );
}


