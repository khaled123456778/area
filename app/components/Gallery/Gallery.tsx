import React, { useRef } from 'react'
import benefitsImg from "../../../public/benefitsImg.png";
import bigPicImg from "../../../public/Big-pic-mage.png";
import connectImg from "../../../public/connectImg.png";
import QuoteImg from "../../../public/QuoteImg.png";
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';

export default function Gallery() {
  const containerRef = useRef(null)
  const BigImgcontainerRef = useRef(null)
  const isInView = useInView(containerRef, {  margin: "-100px" })
  const isBigImgInView = useInView(BigImgcontainerRef, {  margin: "-100px" })

  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.3
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  }

  const images = [benefitsImg, connectImg, QuoteImg];

  return <>
    <motion.div
      ref={containerRef}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "show" : "hidden"}
      className="gallery py-10 flex flex-col gap-10"
    //   -----
    //     whileInView="show"
    //   viewport={{ once: false, margin: "-100px" }}
    >
      {/* Row of smaller images */}
      <motion.div className="imgs-container flex gap-5" variants={containerVariants}>
        {images.map((img, i) => (
          <motion.div key={i} variants={itemVariants}>
            <Image src={img} alt={`galleryImg-${i}`} className="w-[500px] h-[350px]" />
          </motion.div>
        ))}
      </motion.div>

    
    </motion.div>

    <motion.div className="big-img-container"
    ref={BigImgcontainerRef}
      variants={containerVariants}
      initial="hidden"
      animate={isBigImgInView ? "show" : "hidden"}
    >

  {/* Big image */}
      <motion.div className="big-img
      relative group
      overflow-hidden
      " 
      variants={itemVariants}>
        <Image src={bigPicImg} alt="bigGalleryImg" className="h-[700px]
         hover:transform hover:scale-106 hover:transition-transform duration-400 delay-100
         
         " />
         <div className="img-layer pointer-events-none
        absolute inset-0
         bg-[var(--color-third)]/[0.5]
         opacity-0 
         transition-all duration-600  group-hover:transform
         group-hover:opacity-100 
        group-hover:rotate-360 
         flex  place-items-center justify-center
         text-[var(--color-text)]  text-9xl font-semibold tracking-[-0.04em]  
        

         ">

            <h6>Area</h6>

         </div>
      </motion.div>

    </motion.div>
</>
}
