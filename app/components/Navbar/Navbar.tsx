"use client"
import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from "framer-motion";
import { useNavContext } from '@/app/Context/NavContext';
import { LangToggle } from '../LangTogggle/LangToggle';
import { ShinyButton } from "@/components/ui/shiny-button"
import { usePathname } from 'next/navigation';
import { log } from 'console';







type NavbarProps = {
  toggle?: boolean;
  setToggle?: React.Dispatch<React.SetStateAction<boolean>>;
  key?: number
  isHovering?: boolean;
  setIsHovering?: React.Dispatch<React.SetStateAction<boolean>>;
  
};

export default function Navbar(){
    const { activeSection } = useNavContext();
   const { toggle, setToggle, isHovering, setIsHovering } : NavbarProps = useNavContext();
  const [scrolled, setScrolled] = useState(false);
   const pathname = usePathname();
   const [hash, setHash] = useState("");

  //  enter section



// hash
useEffect(() => {
  
  setHash(window.location.hash);
}, [typeof window !== "undefined" && window.location.hash]);


  


 useEffect(() => {
 
  
    const handleScroll = () => {
      if (window.scrollY > 144) { // لو الصفحة اتعملها scroll أكتر من 50px
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
  }, []);
   
   
    function handleToggle() {

 setToggle?.(!toggle)

    }

    const [show,setShow  ] = useState(false)



const navLinks = [
  { text: "Hero", href: "#hero" },
  { text: "Benefits", href: "#benefits" },
  { text: "Specs", href: "#specs" },
  { text: "Contact", href: "#contact" },
];

// motion variants
 const variants = {
    closed: {
      topLine: { rotate: 0, y: -6 },
      middle: { opacity: 1 },
      bottomLine: { rotate: 0, y: 6 },
    },
    open: {
      topLine: { rotate: 45, y: 0 },
      middle: { opacity: 0 },
      bottomLine: { rotate: -45, y: 0 },
    },
  };



  return <>


      <nav className={`navbar flex justify-between items-center pt-[20px] md:pt-[16px]   
${toggle ? 'pb-[50px] rounded-none shadow-none' : 'shadow-[0_2px_4px_rgba(0,0,0,0.1)] dark:shadow-[0_2px_4px_rgba(255,255,255,0.1)]  pb-[22px] rounded-b-3xl'} 
pb-[22px] md:pb-[72px]  sm:px-[20px] md:px-[40px]  overflow-hidden 
shadow-[0_2px_4px_rgba(0,0,0,0.1)] md:shadow-none  md:rounded-none min-[0]:fixed  min-[0]:top-0  md:static  w-full
   z-50 min-[0]:bg-white `}   >

  

       <div className="nav-logo  ">
        <Link href={"/"} className=' text-4xl    font-medium tracking-[-0.1em] '>
        Area
        </Link>
       </div>

 {/* largeScreen-links */}
       <div className=" fixed-container flex justify-center  fixed   z-50 w-full   pointer-events-none    ">
        <div className={`nav-links relative flex gap-7 font-semibold px-[24px] py-[20px] min-[0]:hidden md:flex rounded-4xl 
            ${scrolled ? " bg-white/40   backdrop-filter backdrop-blur-3xl":""}
                
                            `}>
       
    
{navLinks.map((link, index) => (
  <div key={index} className="relative pointer-events-auto">
    <a
      href={link.href}
      className={`duration-300 z-20 cursor-none pointer-events-auto glow-border
        ${
          activeSection === link.href.slice(1)
            ? "text-[var(--color-third)] font-bold"
            : "text-[var(--color-text)] hover:text-[var(--color-third)]"
        }`}
      onMouseEnter={() => {
        if (index === 0) setShow(true);
        setIsHovering?.(true);
      }}
      onMouseLeave={() => {
        if (index === 0) setShow(false);
        setIsHovering?.(false);
      }}
    >
      {link.text}
    </a>

    {/* Tooltip for first link */}
    {show && index === 0 && (
      <div
        className="absolute top-full left-1/2 -translate-x-1/2 mt-2
                   px-3 py-1 bg-[var(--color-text)] text-white text-sm rounded
                   transition-opacity duration-300 whitespace-nowrap"
      >
        tooltip
      </div>
    )}
  </div>
))}


       </div>
       </div>

       <div className="nav-btns flex items-center  
       gap-2
       ">
        <LangToggle/>

        <div className="
 smallScreenToggle
size-8
flex flex-col items-center justify-center
">
  <motion.button
  onClick={() => setToggle(!toggle)}
  className=" 
 
    
  flex flex-col items-center justify-center
  min-[0]:flex md:hidden  
  relative

 
  "
  animate={toggle ? "open" : "closed"}
>
  {/* Line 1 */}
  <motion.span
    className=" absolute w-8 h-[2px] bg-[var(--color-text)] dark:bg-white  "
    variants={{
      closed: { rotate: 0, y:6  },
      open: { rotate: 45, y: 0 },
    }}
    transition={{ duration: 0.3, ease: "easeInOut" }}
  />

  {/* Line 2 */}
  <motion.span
    className=" absolute w-8 h-[2px] bg-[var(--color-text)] dark:bg-white  "
    variants={{
      closed: { opacity: 1 },
      open: { opacity: 0 },
    }}
    transition={{ duration: 0.2 }}
  />

  {/* Line 3 */}
  <motion.span
    className=" absolute  w-8 h-[2px] bg-[var(--color-text)] dark:bg-white   "
    variants={{
      closed: { rotate: 0, y:-6 },
      open: { rotate: -45, y: 0 },
    }}
    transition={{ duration: 0.3, ease: "easeInOut" }}
  />
</motion.button>
</div>


<button className='   flex gap-[2px] group items-center bg-[var(--color-primary)] py-4 ps-6 pe-4 rounded-4xl text-white font-semibold  
         hover:bg-[var(--color-secondary)] duration-400 transition-all  min-[0]:hidden md:flex ms-[33]  cursor-pointer    transform '>
  <a href="https://www.figma.com/fr-fr/sites/" target="_blank" rel="noopener noreferrer">
    Learn More
  </a>
  <span className='btn icon group-hover:translate-y-[-8px] group-hover:scale-y-[1.1] duration-500'>
    <svg width="10" height="6" viewBox="0 0 6 6" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M5.01037 4.98774V1.04618L5.64939 1.08576L0.735155 6.00565L0 5.27049L4.91423 0.356262L4.96513 0.995281H1.0066V-0.00566101L6 0.00564907V4.98774H5.01037Z" fill="white"/>
    </svg>
  </span>
</button>






       </div>

    
        </nav>

        <div className={`toggle-list-container    ${toggle ? ` overflow-hidden relative h-screen` :""}`
          
        }>
          

   {toggle && (
  <motion.div
  className={`toglle-list fixed right-0 left-0 top-28 shadow-[0_2px_4px_rgba(0,0,0,0.1)]
  rounded-b-3xl px-[20px] flex flex-col gap-3 z-40 md:hidden font-semibold  pt-2
  transform duration-500    bg-white   min-[0]:fixed   
  dark:bg-black
`}
initial={{    y: -700 }}
animate={{  y: -110 }}



transition={{ 
  duration: 0.1,
  ease: "linear",
}}
>


            {navLinks.map((link, index) => (
           
               <Link
                key={index}
                href="/"
                className="smallScreen-links hover:text-[var(--color-text)] transition py-[30px] border-t-[var(--color-muted)] border-t-[2px] "
              >
                {link.text} 
              </Link>
          
            ))}

            <div className="list-btn pb-[32px] pt-[50px]">
              <button className="flex gap-[2px] items-center bg-[var(--color-primary)] py-4 ps-6 pe-4 rounded-4xl text-white font-semibold 
              hover:bg-[var(--color-secondary)] duration-400 group sm:flex md:hidden ">
                <a
                  href="https://www.figma.com/fr-fr/sites/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Learn More
                </a>
                <span className="btn icon group-hover:translate-y-[-8px] group-hover:scale-y-[1.1] duration-500">
                  <svg
                    width="10"
                    height="6"
                    viewBox="0 0 6 6"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M5.01037 4.98774V1.04618L5.64939 1.08576L0.735155 6.00565L0 5.27049L4.91423 0.356262L4.96513 0.995281H1.0066V-0.00566101L6 0.00564907V4.98774H5.01037Z"
                      fill="white"
                    />
                  </svg>
                </span>
              </button>
            </div>
          </motion.div>
        )}

  
</div>

  
    </>
}
  