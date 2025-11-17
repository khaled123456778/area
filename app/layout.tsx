
import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import Head from 'next/head';
import LeafCursor from "./components/CustomCursor/CustomCursor";
import CustomCursor from "./components/CustomCursor/CustomCursor";
import { ThemeProvider } from "next-themes";
import { NavProvider } from './Context/NavContext';
import { LangProvider } from "./Context/LangContext";
import { motion } from 'framer-motion';







export const metadata: Metadata = {
  title: "Area",
  description: "Browse Everything",
 
};





export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={``}>

       
       <ThemeProvider  attribute="class" defaultTheme="system" enableSystem>
        <LangProvider>

     
         <NavProvider>
        <div className="">
  
</div>
           <Navbar/>
          <div className="px-[16px] md:px-[40px] ">
   
            {children}
          </div>
          <Footer/>
          </NavProvider>
           
        </LangProvider>

       </ThemeProvider>
      </body>
    </html>

  );
}
