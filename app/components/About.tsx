import { File } from 'lucide-react'
import React from 'react'

const About = () => {
  return (
    <div className='bg-[#000000] px-20 py-10 ' id='about' >
    
    <div className='flex md:flex-row flex-col justify-center items-center '>
     <div className='md:w-[30%]'>
        <span className='text-[#e6e0ef]   text-[35px] font-[font500]'>About me</span>
        <p className='text-[#e6e0ef]'>I help businesses grow their digital presence through smart marketing strategies, strong branding, and data-driven results. My focus is on increasing visibility, engagement, and real business growth across digital platforms. </p>
     
       {/* <div className='mt-8 flex gap-x-5 justify-start'>
        <a href="https://www.linkedin.com/in/muhammd-faiz-mern-stack-develpor-0366b025b/" target='_blank'>
          <svg fill="none" height="20" stroke="white" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="20" xmlns="http://www.w3.org/2000/svg" className="stroke-1"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect height="12" width="4" x="2" y="9"></rect><circle cx="4" cy="4" r="2"></circle></svg>

        </a>
        <a href="https://github.com/faizlaraveldevelpor" target='_blank'>
         <svg fill="none" height="20" stroke="white" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="20" xmlns="http://www.w3.org/2000/svg" className="stroke-1"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>

        </a>
         </div> */}
     </div>
     <div className='lg:w-[40%] flex mt-10 md:mt-0 md:justify-end'>
        <div className=' backdrop-blur-xl hover:scale-[1.05]
            shadow-[0_4px_40px_rgba(255,255,255,0.15)]
            border  
            hover:shadow-[0_4px_60px_rgba(255,255,255,0.3)]
            transition    rounded-2xl md:w-[60%] bg-[#9366dc]/80  '>
  <img src={`/imagebanner-rem.png`} alt="" className={`  rounded-2xl object-cover  h-[350px] w-  w-full opacity-50 hover:opacity-100  `}   />

 </div>
        </div>   
    </div>
    </div>
  )
}

export default About