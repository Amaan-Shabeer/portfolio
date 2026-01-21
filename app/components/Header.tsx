'use client'
import React, { useEffect, useRef, useState } from 'react'
import Menu from './Menu'
import { Phone } from 'lucide-react'

const Header = () => {
     const videoRef = useRef<HTMLVideoElement>(null);
     const [scroll,setscroll]=useState(0)
      useEffect(() => {
        if (videoRef.current) {
        videoRef.current.playbackRate = 0.4; // slow motion
          
        }
          window.addEventListener("scroll",(e)=>setscroll(window.scrollY))
      console.log(scroll)
      }, []);
    
  return (
    <div className={`flex justify-center  sticky top-0 left-0 z-50 ${scroll>300?"flex":""}`}>
      <div className={`pt-5 md:w-[70%] lg:w-[50%] w-full flex   md:px-20 px-5  items-center oswald content header 2xl:w-[1200px]  `} >

        <div className='flex  items-center py-1 sticky  top-0 left-0 z-50  bg-white/10 backdrop-blur-xl
            shadow-[0_4px_40px_rgba(255,255,255,0.15)]
            border border-white/20 
            hover:shadow-[0_4px_60px_rgba(255,255,255,0.3)]
            transition  px-5 w-full rounded-2xl  '>
            <div className='w-full'><Menu/></div>
            <div>
        {/* <span className='rounded-2xl cursor-pointer text-center border border-white/20 
            hover:shadow-[0_4px_60px_rgba(255,255,255,0.3)]
            transition  px-5 w-full  bg-[#6D28D9]    py-[5px] flex items-center gap-x-2  text-[#e6e0ef] '><Phone className='size-[15px]'/><h4 className='font-semibold font-[font300]'>Book a call</h4></span> */}
       </div>
        </div>
       
    </div>
    </div>
  )
}

export default Header