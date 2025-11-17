import React from 'react'
import QuoteImg from"../../../public/QuoteImg.png"
import Image from 'next/image'

export default function QuoteSec() {
  return (
    
    <section className='  pb-[120] flex sm:flex-col items-center lg:flex-row min-[0]:gap-10  lg:gap-5 border-b-[1px] border-[var(--color-text)]/[0.2]    '>
     <div className="img overflow-hidden flex-1   ">
         <Image src={QuoteImg} alt="quoteImg" className='rounded-3xl '/>
     </div>

     <div className="   text border-t-[1px] border-[var(--color-text)]/[0.2] min-[0]:pt-[40] min-[0]:pb-[100] py-[42.5] lg:py-[140] pl-[50] gap-[50px] 
     flex flex-col flex-1 ">
 <div className="quote text-4xl font-[font-heading] w-full">
<p className='line-clamp-6 w-[minmax(200px,_90%)]
 lg:w-[90%]   '>
    “I was skeptical, but Area has completely 
    transformed the way I manage my business. The data
     visualizations are so clear and intuitive, and  the platform is 
    so easy to use. I can &apos;t imagine  running my company without it.”
</p>
 </div>

 <div className="autor flex lg:flex-col gap-2 md:flex-row">
    <div className="autor-name ">
        <span >
            John Smith
        </span>
    </div>
     <div className="autor-ref  text-[var(--color-primary)]">
        <span className='flex gap-2'>
           <span> Head </span> <span>of </span> <span>Data</span>
        </span>
     </div>
 </div>

     </div>
        </section>
  )
}
