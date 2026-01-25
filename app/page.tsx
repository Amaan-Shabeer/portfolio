'use client'
import React, { useEffect, useRef } from 'react'
import Header from './components/Header'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import { ArrowRight, Copy, Hand, ThumbsUp } from 'lucide-react'
import Work from './components/work'
import Skills from './components/Skills'
import About from './components/About'
import LetsContect from './components/LetsContect'

import { toast } from "sonner"
const Page = () => {
       const videoRef = useRef<HTMLVideoElement>(null);
        
          useEffect(() => {
            if (videoRef.current) {
            videoRef.current.playbackRate = 0.4; // slow motion
              
            }
          }, [videoRef]);
  // window.scrollBy()

  return (
    <div className=' flex flex-col 2xl:items-center' id='home'>
    <div className=' flex    py-20   w-full  2xl:justify-center md:px-20'>
      <video src="/bannervideo4.mp4" autoPlay loop muted playsInline className='video-bg duration-500' ref={videoRef}></video>
      <div className='flex flex-col items-center  w-full  2xl:w-[1200px] content'>
        <div className='mb-0 relative w-[150px] h-[150px]  border-solid border-4 border-[#6D28D9] z-40 rounded-full shadow-[0_4px_60px_rgba(255,255,255,0.3)]
            transition'>
        <img src={`/imagebanner-rem.png`}   className='rounded-full h-[220px] w-[200px] -top-[78px]  z-0 absolute object-cover object-top  '/>
        
        </div>
        <span className='mt-2 flex items-start gap-x-1'><p className='text-[#e6e0ef] text-[14px] font-[font300]'>Hi i am Amaan</p> <ThumbsUp className='text-yellow-400 size-4'/></span>
        
          <h3 className='text-[#d5c1f6] md:text-[40px] text-[30px] mt-2 font-semibold  text-center  font-[font700] '>Digital Growth Through Web & Marketing</h3>
          <span className='flex flex-col md:flex-row md:gap-x-3'>
          <h3 className='text-[#d5c1f6] md:text-[40px] text-[30px] mt-1 font-semibold  text-center font300 font-[font700]'>Web Dev • google & meta Ads• Social Media</h3>
        {/* <h3 className='text-[#d5c1f6] md:text-[40px] text-[30px] mt-1 font-semibold  text-center font300 font-[font600]'>MERN Stack.</h3> */}
        </span>
        <span className='flex items-center mt-8 md:gap-x-8'>
          <LetsContect/>
        <span className='flex gap-x-2 items-center cursor-pointer' onClick={()=>{
          navigator.clipboard.writeText("ceo@amaanshabir.info")
          toast.success("text copied")
        }}><Copy className='text-[#6D28D9]  size-5 cursor-pointer'/><p className='text-[#e6e0ef] text-[12px] font-[font300]'>ceo@amaanshabir.info</p></span>

        </span>
      </div>
    </div>
      <Work/>
      <Skills/>
      <About/>
    </div>
    
  )
}

export default Page