import Image from 'next/image'
import React from 'react'
import bigPicImg from "../../../public/Big-pic-mage.png"
import Btn from '../Btn/Btn';
import BlurText from '@/components/ui/shadcn-io/blur-text';
import { motion, useInView } from 'framer-motion';


export default function BigPicSection() {

    const benefits = [
    {
      id: "01",
      text: "Spot Trends in Seconds: No more digging through numbers.",
    },
    {
      id: "02",
      text: "Make confident decisions faster with clean visuals.",
    },
    {
      id: "03",
      text: "Track your progress effortlessly over time.",
    },
    {
      id: "04",
      text: "Collaborate easily with teammates and share insights.",
    },

  
  ];

 const pRef = React.useRef(null);
const inView = useInView(pRef);

  
  return (
    <section className='bigPicSection flex min-[0]:flex-col   lg:flex-row  gap-[20]  border-b-[2px] border-b-[var(--color-text)]/[0.8]     '>
      <div className="section-text pt-[60] pb-[80] flex-1 border-t-[var(--color-text)]/[0.2] flex flex-col gap-10 ">

      <div className="header font-semibold text-7xl">
        <h4>See the Big Picture</h4>
      </div>

      <div className="p w-[80%] text-[var(--color-text)]/[1] text-[18px] ">
        <p >
            Area turns your data into clear, vibrant visuals that show you exactly what&apos;s happening in each region.
        </p>
      </div>

         <div className="list">
      {benefits.map((item, index) => (
        <div
          key={index}
          className={`list-item-${index + 1} flex items-center gap-[30px] border-t-[var(--color-text)]/[0.2] border-t-[0.5px] py-[20px] text-2xl `}
        >
          <span className="item-num text-gray-700 font-semibold text-[1rem]">
            {item.id}
          </span>
      <motion.p
    ref={pRef}
    animate={{
      opacity: inView ? 1 : 0,
      y: inView ? 0 : 20,
    }}
    transition={{ duration: 0.5, ease: "linear" }}
  >
    <BlurText
      key={inView ? "visible" : "hidden"}
      text={item.text}
      delay={150}
      animateBy="words"
      direction="top"
      className="text-[1rem]"
      
    />
  </motion.p>

          
        </div>
      ))}
    </div>
  
 
    <div className='btn'>
        
 <Btn />
    </div>
    


      </div>

      <div className="section-img min-[0]:w-full  lg:flex-1 overflow-hidden rounded-2xl pb-[120]  ">
        <Image src={bigPicImg} alt="bigPicImg " className='rounded-2xl   min-[0]:h-[744px]  lg:h-[711] '  />
      </div>
    </section>
  )
}
