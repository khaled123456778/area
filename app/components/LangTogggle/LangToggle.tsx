"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { Globe, Moon, Sun } from "lucide-react";
import { useLang } from "@/app/Context/LangContext";

export function LangToggle() {
  const { lang, toggleLang } = useLang();

  return (
    <div className="icon-changer px-2 py-1 
    bg-[var(--color-third)]/[0.7] 
    rounded-3xl 
    w-[60px] 
    flex justify-between items-center
     relative ">
      
   <Globe
        size={21}
        color="var(--color-text)"
        className={`
          absolute top-1/2 -translate-y-1/2
          transition-all duration-300
          
          ${lang === "en" ? "left-1" : "right-1"}
        `}
      />

   <button
   className={ `text-black  ${lang === "en"  && "text-transparent"  }`}
  onClick={toggleLang}
   >
    E
   </button>
   <button
 className={ `text-black  ${lang === "ar"  && "text-transparent"  }`}
    onClick={toggleLang}
   >ع
   </button>
      
     

    </div>
  );
}
