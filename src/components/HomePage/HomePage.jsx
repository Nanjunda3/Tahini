// "use client";
// import styles from "./style.module.scss";
// import Image from "next/image";
// import { motion } from "framer-motion";
// import Link from "next/link";
// import { useEffect, useState } from 'react';

// export default function HomePage({ mousePosition, handle, url }) {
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
//         <Image style={styles.imgSS} src={`/img/${handle}/bg.png`} alt="image" fill/>
//       </div>
//       <motion.div className={styles.vignette}  style={centerCursor}>
//         <div className="w-60">
//           <Link href={url}>
//             <Image src={`/img/${handle}/c.png`} alt="image" fill/>
//           </Link>
//         </div>
//       </motion.div>
//     </div>
//   );
// }

"use client";
import styles from "./style.module.scss";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from 'react';

export default function HomePage({ mousePosition, handle, url }) {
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

  return (
    <div className={styles.homeimages}>
      <div className={styles.imageContainer}>
        {isMobile ? (
          <Link href={url}>
            <Image style={styles.imgSS} src={`/img/${handle}/bg.png`} alt="image" fill/>
          </Link>
        ) : (
          <Image style={styles.imgSS} src={`/img/${handle}/bg.png`} alt="image" fill/>
        )}
      </div>
      <motion.div className={styles.vignette} style={centerCursor}>
        <div className="w-60">
          <Link href={url}>
            <Image src={`/img/${handle}/c.png`} alt="image" fill/>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
