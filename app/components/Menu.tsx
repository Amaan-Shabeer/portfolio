import { Code, Dot, Home, MessageCircle, Phone, User } from 'lucide-react'
import React, { useState } from 'react'
import SlideUpDialog from './ContectDoalog'

const Menu = () => {
  const [activesection,setactivesection]=useState<string>("home")
  return (
    <div className='flex  gap-y-4  font-[font300] w-full justify-center    py-1.5 text-[#e6e0ef] ' >
          <a href="#home" onClick={()=>setactivesection("home")} className={`rounded-2xl cursor-pointer  justify-center  relative px-3  py-[3px] flex items-center gap-x-2  ${activesection=="home"?"bg-[#6D28D9] hover:text-[#e6e0ef]":""}`}>
            <Home className={`size-[15px] md:block hidden ${activesection=="home"?"":"text-[#6D28D9]"}  relative font-[font300]`}/><h4 className={`${activesection=="home"?"":"text-[#e6e0ef]"}`} >Home</h4>
          </a>
          <a href="#about" onClick={()=>setactivesection("about")} className={`rounded-2xl cursor-pointer text-center  px-3   py-[3px] flex items-center gap-x-2  hover:text-[#e6e0ef] hover:scale-[1.05] ${activesection=="about"?"bg-[#6D28D9] hover:text-[#e6e0ef]":""}`}>
<User className={`size-[15px] relative md:block hidden  ${activesection=="about"?"":"text-[#6D28D9]"}`}/><h4 className=''>About</h4>
          </a>
          <a href="#work" onClick={()=>setactivesection("work")} className={`rounded-2xl cursor-pointer text-center  px-3   py-[3px] flex items-center gap-x-2  hover:text-[#e6e0ef] hover:scale-[1.05] ${activesection=="work"?"bg-[#6D28D9] hover:text-[#e6e0ef]":""}`}>
<Code className={`size-[15px] relative md:block hidden  ${activesection=="work"?"":"text-[#6D28D9]"}`}/><h4 className=''>Work</h4>
          </a>
          
        {/* <span className='rounded-2xl cursor-pointer text-center  px-3 py-[3px] flex items-center gap-x-2 hover:text-[#e6e0ef] hover:scale-[1.05]'><MessageCircle className='size-[15px] text-[#6D28D9]'/><h4 className=''>Contect</h4></span> */}
        <SlideUpDialog setactivesection={setactivesection} activesection={activesection}/>
    </div>
  )
}

export default Menu