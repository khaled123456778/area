"use client"
import { useRouter } from 'next/navigation'
import { usePathname } from "next/navigation";



import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import Logos from './components/Logos/Logos'
import BenefitsSection from './components/BenefitsSection/BenefitsSection'
import { useEffect, useRef, useState } from 'react'
import BigPicSection from './components/BigPicSection/BigPicSection';
import SpecsSection from './components/SpecsSection/SpecsSection';
import Schedule from './components/Schedule/Schedule';
import QuoteSec from './components/QuoteSec/QuoteSec';
import MapSec from './components/MapSec/MapSec';
import NumsSec from './components/NumsSec/NumsSec';
import ConnectSec from './components/ConnectSec/ConnectSec';
import CustomCursor from './components/CustomCursor/CustomCursor';
import { useNavContext } from './Context/NavContext';
import Slider from './components/Slider/Slider';
import Gallery from './components/Gallery/Gallery';
import { motion, Variants } from 'framer-motion';




export default function Home() {
 const heroRef = useRef<HTMLDivElement | null>(null);
const benefitsRef = useRef<HTMLDivElement | null>(null);
const specsRef = useRef<HTMLDivElement | null>(null);
const contactRef = useRef<HTMLDivElement | null>(null);


const { setActiveSection } = useNavContext();

 useEffect(() => {
  const sections = [
    heroRef.current,
    benefitsRef.current,
    specsRef.current,
    contactRef.current,
  ];

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && entry.target.id) {
          setActiveSection(entry.target.id);
           // 
        }
      });
    },
    { 
        threshold: 0.4, 
     
     } 
  );

  sections.forEach((sec) => sec && observer.observe(sec));

  return () => observer.disconnect();
}, [setActiveSection]);




const sectionVariant :  Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "linear" } },
  exit: { opacity: 0, y: 20, transition: { duration: 0.6, ease: "linear" } },
};

      
  return <>
    
 

  


        <motion.div 
        variants={sectionVariant}
  initial="hidden"
  whileInView="visible"
  exit="exit"
  viewport={{ once: false, amount: 0.3 }}
        
        
        >
        <Hero id="hero" ref={heroRef} />
      </motion.div>

      <motion.div 
  variants={sectionVariant}
  initial="hidden"
  whileInView="visible"
  exit="exit"
  viewport={{ once: false, amount: 0.3 }}
      >
        <Logos />
      </motion.div>

      <motion.div 
  variants={sectionVariant}
  initial="hidden"
  whileInView="visible"
  exit="exit"
  viewport={{ once: false, amount: 0.3 }}
      >
        <Slider />
      </motion.div>

      <motion.div variants={sectionVariant}
    
  initial="hidden"
  whileInView="visible"
  exit="exit"
  viewport={{ once: false, amount: 0.3 }}
      
      >
        <Gallery />
      </motion.div>

      <motion.div variants={sectionVariant}
     
  initial="hidden"
  whileInView="visible"
  exit="exit"
  viewport={{ once: false, amount: 0.3 }}
      >
    
        <BenefitsSection id="benefits" ref={benefitsRef} />
      </motion.div>

      <motion.div 
  variants={sectionVariant}
  initial="hidden"
  whileInView="visible"
  exit="exit"
  viewport={{ once: false, amount: 0.3 }}
      >
        <BigPicSection />
      </motion.div>

      <motion.div 
  variants={sectionVariant}
  initial="hidden"
  whileInView="visible"
  exit="exit"
  viewport={{ once: false, amount: 0.3 }}
      >
        <SpecsSection id="specs" ref={specsRef} />
      </motion.div>

      <motion.div
  variants={sectionVariant}
  initial="hidden"
  whileInView="visible"
  exit="exit"
  viewport={{ once: false, amount: 0.3 }}
      >
        <Schedule />
      </motion.div>

      <motion.div variants={sectionVariant}
  
  initial="hidden"
  whileInView="visible"
  exit="exit"
  viewport={{ once: false, amount: 0.3 }}
      >
        <QuoteSec />
      </motion.div>

      <motion.div variants={sectionVariant}
 
  initial="hidden"
  whileInView="visible"
  exit="exit"
  viewport={{ once: false, amount: 0.3 }}
      >
        <MapSec />
      </motion.div>

      <motion.div 
  variants={sectionVariant}
  initial="hidden"
  whileInView="visible"
  exit="exit"
  viewport={{ once: false, amount: 0.3 }}
      >
        <NumsSec />
      </motion.div>

      <motion.div variants={sectionVariant}

  initial="hidden"
  whileInView="visible"
  exit="exit"
  viewport={{ once: false, amount: 0.3 }}
      >
        <ConnectSec id="contact" ref={contactRef} />
      </motion.div>
    
 
  </>

}
