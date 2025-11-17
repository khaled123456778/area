"use client"
import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion';
import LogosPage from '../LogosPage/LogosPage';
import { useNavContext } from '@/app/Context/NavContext';

type NavbarProps = {
  toggle: boolean;
  setToggle: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function Logos() {
  const [fillColor, setFillColor] = useState("#AEAEAE");
     const { toggle, setToggle } : NavbarProps = useNavContext();
  

  useEffect(() => {
    if (toggle) {
      // أول ما يتفتح: أبيض مرتين وبعدين يرجع
      setFillColor("#fff");
      const t1 = setTimeout(() => setFillColor("#AEAEAE"), 300);
      const t2 = setTimeout(() => setFillColor("#fff"), 600);
      const t3 = setTimeout(() => setFillColor("#AEAEAE"), 900);
      return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
    } else {
      // أول ما يتقفل: أبيض مرة واحدة وبعدين يرجع
      setFillColor("#fff");
      const t = setTimeout(() => setFillColor("#AEAEAE"), 400);
      return () => clearTimeout(t);
    }
  }, [toggle]);
  return (
  <LogosPage fillColor={fillColor} toggle={toggle}  setToggle={setToggle} />
  )
}



