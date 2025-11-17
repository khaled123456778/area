import Image from 'next/image'
import heroImg from "../../../public/heroImg.png"
import middeHeroImg from "../../../public/middeleHeroImg.png"
import smallHeroImg from "../../../public/smallScreenImg.png"
import {  motion,  Variants } from 'framer-motion';
import { useLang } from '@/app/Context/LangContext'
import React, { forwardRef } from "react";


interface HeroSectionProps {
  id?: string;
}

const Hero = forwardRef<HTMLDivElement,HeroSectionProps>((props, ref) => {
const text = `Browse
everything.`;

const headerLetters = Array.from(text);


  const { lang, toggleLang } = useLang();

const headerVariant :Variants = {
  hide: { 
    translateY: "-100%" 
  },
  show: { 
    translateY: 0,
    //--
    transition: {
      duration: 0.6,
      ease: "linear",
    },
    // -
  },
  exit:{
    translateY: "-100%",
    transition: {
      duration: 0.6,
      ease: "linear",
    },
  },
};


  return <>
  
<div className=" min-[0]:pt-[130px] md:pt-[30] "
ref={ref}
id={props.id} 
>
  <header className='hero flex flex-col items-center justify-center gap-[80px] text-center 
    w-full lg:text-nowrap  h-screen overflow-hidden 
    z-0 pt-6  '
    >
  

      <motion.div className="hero-header  w-full "
      
      >
        <motion.h1 className=
        '2xl:text-[200px]    xl:text-[165px]   tracking-tighter    lg:text-nowrap sm:text-wrap  leading-[130px] '
          variants={headerVariant}
          initial="hide"
          whileInView="show"
          exit="exit"

      
         >
          {/* large-header */}
         <div className="min-[0]:hidden md:block text-wrap text-[170px] leading-[140px] tracking-tighter lg:text-nowrap lg:text-[135px] 2xl:text-[200px]  xl:text-[165px]  
        bg-[linear-gradient(to_right,var(--color-primary)_50%,var(--color-text)_75%,var(--color-third)_100%)] 
        bg-clip-text  animate-gradient bg-[length:200%_200%]  text-transparent  animate-gradient  h-[200] 
           "
           
           >
            
         { lang=== "en" ? "Browse everything." : "اكتشف كل شي"}
         </div>
{/* small header */}
  <div className="  small-header text-[160px]  flex flex-col flex-wrap justify-center items-center leading-[130px] text-center  tracking-tighter   md:hidden  ">
  <div className=" word-1 flex  flex-wrap  items-center justify-center">
    <span>B</span>
    <span>r</span>
    <span>o</span>
    <span>w</span>
    <span>s</span>
    <span>e</span>
  </div>
  <div className=" word-2 flex  flex-wrap items-center justify-center">
    <span>e</span>
    <span>v</span>
    <span>e</span>
    <span>r</span>
    <span>y</span>
    <span>t</span>
    <span>h</span>
    <span>i</span>
    <span>n</span>
    <span>g</span>
    <span>.</span>
  </div>
</div>

  </motion.h1>
        
      </motion.div>



       {/* largeScreen */}

<motion.div className="img-container w-full  relative  overflow-hidden   rounded-3xl  min-[0]:hidden md:hidden lg:block flex-1 "  initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 ,
  ease: "linear",
}}>

    {/* الصورة */}
    <motion.div className="heroImg relative z-20    overflow-hidden "  initial={{ translateY: 50 }} animate={{ translateY:0 }} transition={{ duration: 0.6  ,
  ease: "easeIn",
}}>
      <Image
        src={heroImg}
        alt="heroImg"
        className="mx-auto lg:w-[1000px] relative z-20   "
      />
    </motion.div>

   
    <div className="img-bg absolute bottom-0 w-full min-[0]:h-[70%]   bg-[var(--color-secondary)]  rounded-t-3xl z-10"></div>

</motion.div>


{/* miiddleScreen */}
<motion.div className="img-container w-full relative overflow-hidden rounded-3xl  min-[0]:hidden md:block lg:hidden 
 "  initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 ,
  ease: "linear",
}}>


  <motion.div className="heroImg relative z-20 h-[600px]  "  initial={{ translateY: 50 }} animate={{ translateY:0 }} transition={{ duration: 0.6  ,
  ease: "easeIn",
}}> 
    <Image
      src={middeHeroImg}
      alt="heroImg"
      className="mx-auto absolute top-0 left-1/2 -translate-x-1/2 z-20 w-[880px] translate-y  "
    />
  </motion.div>

  <div className="img-bg absolute bottom-0 w-full h-[70%] bg-[var(--color-secondary)] rounded-t-3xl z-10"></div>

</motion.div>


{/* smallScreen */}

  <motion.div className="img-container w-full relative  top-20   rounded-3xl min-[0]:block md:hidden lg:hidden h-[100%]   "  initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 ,
  ease: "linear",
}}>

 
  <div className="img-bg absolute  w-full bg-[var(--color-secondary)] rounded-3xl z-10   h-[80%] sm:h-[80%]    min-[0]:h-[70%]   "></div>


  {/* الأب النسبي */}
  <motion.div className="heroImg relative z-20  "  initial={{ translateY:50 }} animate={{ translateY:0 }} transition={{ duration: 0.6  ,
  ease: "easeIn",
}}> 
    <Image
      src={smallHeroImg}
      alt="heroImg"
      className=" absolute  z-20 w-[880px]  sm:h-screen    -translate-y-40  "
    />
    
  </motion.div>

</motion.div>








      
      </header>
</div>

     
      </>
 } )
Hero.displayName = "Hero";

export default Hero;
