import React from 'react'
import Logos from '../Logos/Logos';
import { ModeToggle } from '../ModeToggle/ModeToggle';

export default function Footer() {

    const tabs = ["Benefits", "Specifications", "How-to"];
  return <>
   <footer className='px-[16] py-[40] 
    flex flex-col  gap-20 
    myBorder border-t-1 '>
      <div className="upper-part flex justify-between items-start">
          <div className="links flex flex-col md:flex-row gap-[27] flex-1 ">
             {tabs.map((tab, index) => (
        <a
          key={index}
          className="text-lg font-bold"
        >
          {tab}
        </a>
      ))}

        </div>

        <ModeToggle/>
      </div>

        <div className="lower-part flex min-[0]:justify-between  items-end gap-[40] 
        text-[var(--color-primary)]
        w-full">
       <div className="left-part flex items-end gap-[40]">
         <span className="logo">
                <svg width="32" height="70" viewBox="0 0 32 70" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M22.3379 21.5869L31.751 32.6748L27.9258 35.9121L22.3379 29.3125V45H24.8379V70H19.8379V45H17.3379V15H22.3379V21.5869ZM12.4248 44.999L7.83789 69.999H2.75L7.33789 44.999H12.4248ZM4.6748 35.8877L0 34.1123L7.22461 15H12.5752L4.6748 35.8877ZM17.3389 9.9502H12.3389V0H17.3389V9.9502Z" />
</svg>
        </span>
{/* large-title */}
        <div className="year-title flex gap-[16px]
         sm:hidden md:flex ">
           <span className="title -tracking-tighter">
               © Area.
            </span>

            <span className="year pe-[32.25] ">
                2025
            </span>
            

        </div>
       </div>
{/* small-title */}
        <div className="year-title flex gap-[16px] 
        md:hidden">
           <span className="title -tracking-tighter">
               © Area.
            </span>

            <span className="year pe-[32.25] ">
                2025
            </span>
            

        </div>

        <div className="all-rights">
            <p>
                All Rights Reserved
            </p>
        </div>


        </div>
    </footer>
  </>
   
  
}
