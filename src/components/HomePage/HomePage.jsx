'use client'
import styles from './style.module.scss'
import Image from 'next/image';
import { motion } from 'framer-motion';
export default function HomePage({mousePosition, handle, url}) {
  
  const { x, y } = mousePosition;
  
  return (
    <div className={styles.homeimages}>
        <div className={styles.imageContainer} onClick={url}>
            <Image 
                src={`/img/${handle}/bg.png`}
                alt="image"
                fill
            />
        </div>
        <motion.div
         className={styles.vignette}
         style={{x, y}}
         >
          <Image 
            src={`/img/${handle}/c.png`}
            alt="image"
            fill
          />
        </motion.div>
    </div>
  )
}
