import React, { forwardRef } from 'react'
import Btn from '../Btn/Btn'
interface specesSectionProps {
  id?: string;
}


const SpecesSection = forwardRef<HTMLDivElement,specesSectionProps>((props, ref) => {

  return <>
    <section className='flex flex-col items-center py-[80] px-[240] gap-10'
    ref={ref}
    id={props.id}
    >
       <div className="title  text-[var(--color-text)]">
        <h6 className='text-[var(--color-text)]'>
          Specs
        </h6>
       </div>
       <div className="header text-6xl    md:text-nowrap ">
{/* large header */}
<div className="large-header min-[0]:hidden md:block">
<h4>
Why Choose Area?
</h4>
</div>

  {/* small header */}
         <h4 className='min-[0]:block md:hidden' >
        <div className=" flex gap-3 items-center ">
            <span> Why</span>
          <span> Choose</span>
        </div>
          <div className=' text-center'>Area</div>
         </h4>
           

       </div>
       <div className="p text-center text-[var(--color-text)]">
        <p>
          You need a solution that keeps up. That’s why we developed Area. A developer-friendly approach to streamline your business. 
        </p>
       </div>
       <div className="btn">
         <Btn />
       </div>

        </section>
  </>
  
})
SpecesSection.displayName = "SpecesSection";
export default SpecesSection;
