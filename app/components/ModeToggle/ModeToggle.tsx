"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
 




export function ModeToggle() {
  const { setTheme , theme } = useTheme();

    return <>
  
<div className="icon-changer px-1 py-1

 bg-[var(--color-third)]/[0.2]
  rounded-3xl
 w-[60]
 flex justify-between 
 relative
  
 ">

    <div className={`rounded-bg 
 bg-[var(--color-third)]/[0.4]
  rounded-full
  p-[12] 
  w-[20] h-[20]
  absolute transform top-1/2 -translate-y-1/2
  transition-all duration-300
  ${theme === "dark" ? "right-0" : "left-0"}
  flex items-center justify-center
 pointer-events-none
    `}
    >

    </div>
    {/* sun */}
    <button title="false"
  onClick={() => setTheme("light")}
  className={`transition-opacity duration-300
 ${theme === "dark" ? "opacity-100" : "opacity-0"}
  `}
 >
<Sun size={20} color="green"   />
</button>

{/* moon */}
<button title="false"
 onClick={() => setTheme("dark")}
>
<Moon size={20} 
color="green" 
 className={`transition-opacity duration-300 ${theme === "light" ? "opacity-100" : "opacity-0"}`}

/>
</button>
</div>
  </>
}
