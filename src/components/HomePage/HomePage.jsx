"use client";
import styles from "./style.module.scss";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
export default function HomePage({ mousePosition, handle, url }) {
  const { x, y } = mousePosition;

  return (
    <div className={styles.homeimages}>
      <div className={styles.imageContainer}>   
          {/* <a href={url}> */}
          <Image src={`/img/${handle}/bg.png`} alt="image" fill />
          {/* </a>   */}
      </div>
      <motion.div className={styles.vignette} style={{ x, y }}>
        <div className="w-60">
        <Link href={url}>
          <Image src={`/img/${handle}/c.png`} alt="image" fill />
          </Link>  
        </div>
      </motion.div>
    </div>
  );
}
