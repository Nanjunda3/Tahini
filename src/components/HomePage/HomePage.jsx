

// png working


// "use client";
// import styles from "./style.module.scss";
// import Image from "next/image";
// import { motion } from "framer-motion";
// import Link from "next/link";
// import { useEffect, useState } from 'react';

// export default function HomePage({ mousePosition, handle, url }) {
//   console.log('handle is',handle);
//   const { x, y } = mousePosition;
//   const [isMobile, setIsMobile] = useState(false);

//   useEffect(() => {
//     const handleResize = () => {
//       setIsMobile(window.innerWidth <= 600);
//     };
    
//     handleResize();
//     window.addEventListener('resize', handleResize);
    
//     return () => {
//       window.removeEventListener('resize', handleResize);
//     };
//   }, []);

//   const centerCursor = isMobile ? { x: '10%', y: '20%' } : { x, y };

//   return (
//     <div className={styles.homeimages}>
//       <div className={styles.imageContainer}>
//         {isMobile ? (
//           <Link href={url}>
//             <Image style={styles.imgSS} src={`/img/${handle}/bg.png`} alt="image" fill/>
//           </Link>
    
//         ) : (
//           <Image style={styles.imgSS} src={`/img/${handle}/bg.png`} alt="image" fill/>
//         )}
//       </div>
//       <motion.div className={styles.vignette} style={centerCursor}>
//         <div className="w-60">
//           <Link href={url}>
//             <Image src={`/img/${handle}/c.png`} alt="image" fill/>
//           </Link>
          
//         </div>
//       </motion.div>
//     </div>
//   );
// }

// "use client";
// import React, { useEffect, useState } from 'react';
// import { motion } from 'framer-motion';
// import Link from 'next/link';
// import styles from './style.module.scss';

// export default function HomePage({ mousePosition, handle, url }) {
//   console.log('handle is', handle);
//   const { x, y } = mousePosition;
//   const [isMobile, setIsMobile] = useState(false);

//   useEffect(() => {
//     const handleResize = () => {
//       setIsMobile(window.innerWidth <= 600);
//     };

//     handleResize();
//     window.addEventListener('resize', handleResize);

//     return () => {
//       window.removeEventListener('resize', handleResize);
//     };
//   }, []);

//   const centerCursor = isMobile ? { x: '10%', y: '20%' } : { x, y };

//   // Determine the file extension (e.g., png or svg) based on the handle
//   const fileExtension = handle.endsWith('.svg') ? 'svg' : 'png';

//   return (
//     <div className={styles.homeimages}>
//       <div className={styles.imageContainer}>
//         {isMobile ? (
//           <Link href={url}>
//             {fileExtension === 'svg' ? (
//               <img src={`/img/${handle}`} alt="image" className={styles.imgSS} />
//             ) : (
//               <img src={`/img/${handle}`} alt="image" className={styles.imgSS} />
//             )}
//           </Link>
//         ) : (
//           <img style={styles.imgSS} src={`/img/${handle}/bg.png`} alt="image" fill/>
//         )}
//       </div>
//       <motion.div className={styles.vignette} style={centerCursor}>
//         <div className="w-60">
//           <Link href={url}>
//             {fileExtension === 'svg' ? (
//               <img src={`/img/${handle}`} alt="image" />
//             ) : (
//               <img src={`/img/${handle}/c.png`} alt="image" />
//             )}
//           </Link>
//         </div>
//       </motion.div>
//     </div>
//   );
// }



// only svg
// "use client";
// import React, { useEffect, useState } from 'react';
// import { motion } from 'framer-motion';
// import Link from 'next/link';
// import styles from './style.module.scss';

// export default function HomePage({ mousePosition, handle, url }) {
//   console.log('handle is', handle);
//   const { x, y } = mousePosition;
//   const [isMobile, setIsMobile] = useState(false);

//   useEffect(() => {
//     const handleResize = () => {
//       setIsMobile(window.innerWidth <= 600);
//     };

//     handleResize();
//     window.addEventListener('resize', handleResize);

//     return () => {
//       window.removeEventListener('resize', handleResize);
//     };
//   }, []);

//   const centerCursor = isMobile ? { x: '10%', y: '20%' } : { x, y };

//   return (
//     <div className={styles.homeimages}>
//       <div className={styles.imageContainer}>
//         {isMobile ? (
//           <Link href={url}>
//             <object
//               type="image/svg+xml"
//               data={`/img/${handle}/bg.svg`}
//               className={styles.imgSS}
//             >
//               Your browser does not support SVG
//             </object>
//           </Link>
//         ) : (
//           <object
//             type="image/svg+xml"
//             data={`/img/${handle}/bg.svg`}
//             className={styles.imgSS}
//           >
//             Your browser does not support SVG
//           </object>
//         )}
//       </div>
//       <motion.div className={styles.vignette} style={centerCursor}>
//         <div className="w-60">
//           <Link href={url}>
//             <object
//               type="image/svg+xml"
//               data={`/img/${handle}/c.svg`}
//             >
//               Your browser does not support SVG
//             </object>
//           </Link>
//         </div>
//       </motion.div>
//     </div>
//   );
// }


// svg + png 


// "use client";
// import React, { useEffect, useState } from 'react';
// import { motion } from 'framer-motion';
// import Link from 'next/link';
// import styles from './style.module.scss';

// export default function HomePage({ mousePosition, handle, url }) {
//   console.log('handle is', handle);
//   const { x, y } = mousePosition;
//   const [isMobile, setIsMobile] = useState(false);
//   const [hasBgSvg, setHasBgSvg] = useState(true);
//   const [hasCSvg, setHasCSvg] = useState(true);

//   useEffect(() => {
//     const handleResize = () => {
//       setIsMobile(window.innerWidth <= 600);
//     };


    
//     handleResize();
//     window.addEventListener('resize', handleResize);

//     return () => {
//       window.removeEventListener('resize', handleResize);
//     };
//   }, []);

//   useEffect(() => {
//     // Check if the SVG files exist
//     fetch(`/img/${handle}/bg.svg`)
//       .then((response) => {
//         if (!response.ok) {
//           setHasBgSvg(false); // bg.svg file doesn't exist
//         }
//       })
//       .catch(() => setHasBgSvg(false));

//     fetch(`/img/${handle}/c.svg`)
//       .then((response) => {
//         if (!response.ok) {
//           setHasCSvg(false); // c.svg file doesn't exist
//         }
//       })
//       .catch(() => setHasCSvg(false));
//   }, [handle]);

//   const centerCursor = isMobile ? { x: '10%', y: '20%' } : { x, y };

//   return (
//     <div className={styles.homeimages}>
//       <div className={styles.imageContainer}>
//         {isMobile ? (
//           <Link href={url}>
//             {hasBgSvg ? (
//               <object
//                 type="image/svg+xml"
//                 data={`/img/${handle}/bg.svg`}
//                 className={styles.imgSS}
//               >
//                 Your browser does not support SVG
//               </object>
//             ) : (
//               <img src={`/img/${handle}/bg.png`} alt="Background" className={styles.imgSS} />
//             )}
//           </Link>
//         ) : (
//           <React.Fragment>
//             {hasBgSvg ? (
//               <object
//                 type="image/svg+xml"
//                 data={`/img/${handle}/bg.svg`}
//                 className={styles.imgSS}
//               >
//                 Your browser does not support SVG
//               </object>
//             ) : (
//               <img src={`/img/${handle}/bg.png`} alt="Background" className={styles.imgSS} />
//             )}
//           </React.Fragment>
//         )}
//       </div>
//       <motion.div className={styles.vignette} style={centerCursor}>
//         <div className="w-60">
//           <Link href={url}>
//             {hasCSvg ? (
//               <object
//                 type="image/svg+xml"
//                 data={`/img/${handle}/c.svg`}
//               >
//                 Your browser does not support SVG
//               </object>
//             ) : (
//               <img src={`/img/${handle}/c.png`} alt="C" />
//             )}
//           </Link>
//         </div>
//       </motion.div>
//     </div>
//   );
// }



"use client";
import { useRef, useEffect, useState } from 'react';
import styles from "./style.module.scss";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";


export default function HomePage({ mousePosition, handle, url }) {
  console.log('handle is', handle);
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


