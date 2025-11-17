import React from 'react'
import Btn from '../Btn/Btn'

export default function MapSec() {
  return (
    <section>
        <header className="header flex flex-col md:flex-row md:justify-between md:items-center gap-[40]
        py-[80]">
            <div className="header-text text-[6.5rem] t md:text-[5rem] text-nowrap overflow-hidden 
            pr-[12]
              ">
                <h5>
                    Map Your Success
                </h5>
            </div>
            <div className="header-btn ">
                <Btn/>
            </div>
        </header>
        </section>
  )
}
