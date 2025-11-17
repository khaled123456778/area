import { Button } from '@/app/(pages)/ui/moving-border'
import React from 'react'

export default function Btn() {
  return (
        <Button
      
        borderRadius="1.75rem"
        className="bg-[var(--color-third)]  text-[var-black] border-0 font-bold 
         hover:text-white   hover:bg-[var(--color-primary)]/[0.5]  duration-400 "
      >
        Discover More
      </Button>
  )
}
