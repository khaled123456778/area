"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { useNavContext } from "@/app/Context/NavContext";
type cursorProps = {
  isHovering?: boolean;
    setIsHovering?: React.Dispatch<React.SetStateAction<boolean>>;
};
export default function CustomCursor() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const {isHovering}=useNavContext();


  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (

   
     <div
    className={`fixed w-5 h-5 pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 transition-transform duration-75
           ${isHovering ? "bg-[var(--color-text)]/[0.6] transition-color duration-150" : "bg-[var(--color-primary)]"}
rounded-full
            shadow-[0_0_8px_2px_var(--color-primary)] `}

     style={{
    top: mousePos.y,
    left: mousePos.x,
  }}


    >
        
     
    </div>
 
  );
}
