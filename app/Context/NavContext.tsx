"use client";
import React, { createContext, useContext, useState } from "react";

// 1️⃣ نحدد نوع البيانات اللي هيتشاركها الـ Context
type NavContextType = {
  toggle: boolean;
  isHovering: boolean;
  activeSection: string;
  setToggle: React.Dispatch<React.SetStateAction<boolean>>;
  setIsHovering: React.Dispatch<React.SetStateAction<boolean>>;
  setActiveSection: React.Dispatch<React.SetStateAction<string>>;
};

// 2️⃣ نعمل الـ Context نفسه
const NavContext = createContext<NavContextType | undefined>(undefined);

// 3️⃣ نعمل الـ Provider اللي هنلف بيه كل الصفحات
export function NavProvider({ children }: { children: React.ReactNode }) {
  const [toggle, setToggle] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [activeSection, setActiveSection] = useState("");


  return (
    <NavContext.Provider value={{ toggle, setToggle, isHovering, setIsHovering ,activeSection  ,setActiveSection }}>
      {children}
    </NavContext.Provider>
  );
}

// 4️⃣ نعمل Hook عشان نستخدم الـ Context بسهولة
export function useNavContext() {
  const context = useContext(NavContext);
  if (!context) throw new Error("useNav must be used within NavProvider");
  return context;
}
