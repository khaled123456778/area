import React, { forwardRef } from 'react'
import connectImg from"../../../public/connectImg.png"
import Image from 'next/image'
import { clsx } from 'clsx';
interface contactSectionProps {
  id?: string;
}


const contact = forwardRef<HTMLDivElement,contactSectionProps>((props, ref) => {
  return <>
    <section className=" flex flex-col items-center gap-[40px] "
    ref={ref}
    id={props.id}
    >
        <div className="img  w-full   ">
            <Image src={connectImg} alt="connectImg" className='rounded-4xl  
            sm:h-[640px]  md:h-[664px] w-full  
           ' />
        </div>
        <div className="connect-with-us min-[0]:px-[0] md:px-[100] lg:px-[300] py-[120]
        flex flex-col items-center  text-center gap-[40px] ">
<header className=' sm:text-8xl md:text-6xl
 w-full flex-1 '>
    <h3 className='' >
        Connect with us
    </h3>
</header>

<div className="p text-[var(--color-text)]
 sm:w-[50%] md:w-[90%] ">
    <p>
Schedule a quick call to learn how Area can turn your regional data into a
 powerful advantage.
    </p>
</div>

<div className="btn  flex w-full ">
    <button className='greenBtn flex  justify-center flex-1
     group py-[14] '>
       <span>
         learn more
       </span>
                 <span className='btn icon group-hover:translate-y-[-8px] group-hover:scale-y-[1.1] duration-500'>
  <svg className='w-[7px] h-[7px]' fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M5.01037 4.9934V1.05184L5.64939 1.09142L0.735155 6.01131L0 5.27615L4.91423 0.361923L4.96513 1.00094H1.0066V0L6 0.0113101V4.9934H5.01037Z" fill="white"/>
</svg>

  </span>
    </button>
   


</div>
        </div>
    </section>
  </>
})
contact.displayName = "contact";
export default contact
