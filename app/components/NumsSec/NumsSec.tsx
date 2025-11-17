import React from 'react'

export default function NumsSec() {
  return (
    <section className=' num-cards flex  gap-[20px]
    pb-[100]
   scrollbar scrollbar-track-black scrollbar-thumb-[#929292] '>
       <div className="card-content pb-[21] flex-1/2 myBorder border-t-1">
         <div className="num py-[60] pe-[30]">
            <span className=' num text-8xl text-[var(--color-text)]'>
                01
            </span>
        </div>
       <div className="text flex flex-col gap-5">
         <div className="header text-2xl">
            <h6>
                Get Started
            </h6>
         </div>
        <div className="numv text-[var(--color-text)]">
            <p>
                With our intuitive setup, you’re 
                up and running in minutes.
            </p>
        </div>
       </div>
       </div>
       <div className="card-content pb-[21] flex-1/2 myBorder border-t-1">
         <div className="num py-[60] pe-[30]">
            <span className=' num text-8xl text-[var(--color-text)]'>
                02
            </span>
        </div>
       <div className="text flex flex-col gap-5">
         <div className="header text-2xl">
            <h6>
                Get Started
            </h6>
         </div>
        <div className="num text-[var(--color-text)]">
            <p>
               Make informed decisions to exceed your goals.
            </p>
        </div>
       </div>
       </div>
       <div className="card-content pb-[21] flex-1/3 myBorder border-t-1">
         <div className="num py-[60] pe-[30]">
            <span className=' num text-8xl text-[var(--color-text)]'>
                03
            </span>
        </div>
       <div className="text flex flex-col gap-5">
         <div className="header text-2xl">
            <h6>
                Get Started
            </h6>
         </div>
        <div className="numv text-[var(--color-text)]">
            <p>
               Make informed decisions to exceed your goals.
            </p>
        </div>
       </div>
       </div>
        </section>
  )
}
