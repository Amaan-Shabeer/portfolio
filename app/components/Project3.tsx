import React from 'react'

function Project3() {
  return (
 <div className='h-screen z-50  project3'>
          <div className='project3-3 opacity-25 w-full flex lg:flex-row flex-col gap-x-10 gap-y-7 lg:gap-y-0 2xl:w-[1200px] p3scroll shadow rounded-2xl pt-10 bg-[#000000] px-20'>
 <div className=' backdrop-blur-xl
            shadow-[0_4px_40px_rgba(255,255,255,0.15)]
            border border-white/20 
            hover:shadow-[0_4px_60px_rgba(255,255,255,0.3)]
            transition  p-3  rounded-2xl lg:w-[60%] w-full bg-[#341565]/50 max-h-[450px] '>
  <img src="/project2.avif" alt="" className='rounded-2xl object-cover max-h-[420px] w-[420px] w-full'/>
 </div>
 <div className='lg:w-[40%] lg:ml-12  '>
    
        <h3 className='text-[#e6e0ef]   text-[35px] font-[font700]'> Ventures</h3>
        <p className='text-gray-200 text-[15px] mt-2 font-normal font-[font300] '>A platform designed for early-stage entrepreneurs to pitch, browse, and engage with startup ideas. It’s built to impress both users and investors with blazing speed, compelling visuals, and a modern tech stack.</p>
        <div className='flex gap-4 mt-5 flex-wrap '>
            <span className='flex items-center gap-x-2 w-fit px-5 py-[2px] rounded-2xl border  bg-white/10 backdrop-blur-xl
            shadow-[0_4px_40px_rgba(255,255,255,0.15)]
             border-white/20 
            hover:shadow-[0_4px_60px_rgba(255,255,255,0.3)]
            transition hover:bg-[#6D28D9] cursor-pointer'>
                <svg aria-label="Next.js" className="inline-block size-4 rounded" height="16" width="16" fill="none" viewBox="0 0 180 180"><g mask="url(#nextjs_icon_dark__a)"><circle cx="90" cy="90" fill="black" r="87" stroke="white" stroke-width="6"></circle><path d="M149.508 157.52L69.142 54H54V125.97H66.1136V69.3836L139.999 164.845C143.333 162.614 146.509 160.165 149.508 157.52Z" fill="white"></path><rect fill="white" height="72" width="12" x="115" y="54"></rect></g></svg>
                <p className='text-[#e6e0ef] text-[16px]  font-[font300]'>Nextjs</p>
            </span>
            <span className='flex items-center gap-x-2 w-fit px-5 py-[2px]  rounded-2xl border  bg-white/10 backdrop-blur-xl
            shadow-[0_4px_40px_rgba(255,255,255,0.15)]
             border-white/20 
            hover:shadow-[0_4px_60px_rgba(255,255,255,0.3)]
            transition hover:bg-[#6D28D9] cursor-pointer'>
                <img src="/reactsvg.svg" className='w-[16px]' alt="" />
                <p className='text-[#e6e0ef] text-[16px]  font-[font300]'>Reactjs</p>
            </span>
            <span className='flex items-center gap-x-2 w-fit px-5 py-[2px]  rounded-2xl border  bg-white/10 backdrop-blur-xl
            shadow-[0_4px_40px_rgba(255,255,255,0.15)]
             border-white/20 
            hover:shadow-[0_4px_60px_rgba(255,255,255,0.3)]
            transition hover:bg-[#6D28D9] cursor-pointer'>
                <img src="/typescript.png" className='w-[16px]' alt="" />
                <p className='text-[#e6e0ef] text-[16px]  font-[font300]'>Typescript</p>
            </span>
            <span className='flex items-center gap-x-2 w-fit px-5 py-[2px]  rounded-2xl border  bg-white/10 backdrop-blur-xl
            shadow-[0_4px_40px_rgba(255,255,255,0.15)]
             border-white/20 
            hover:shadow-[0_4px_60px_rgba(255,255,255,0.3)]
            transition hover:bg-[#6D28D9] cursor-pointer'>
                <img src="/node-js.png" className='w-[16px]' alt="" />
                <p className='text-[#e6e0ef] text-[16px]  font-[font300]'>Nodejs</p>
            </span>
            <span className='flex items-center  w-fit px-5 py-[2px]  rounded-2xl border  bg-white/10 backdrop-blur-xl
            shadow-[0_4px_40px_rgba(255,255,255,0.15)]
             border-white/20 
            hover:shadow-[0_4px_60px_rgba(255,255,255,0.3)]
            transition hover:bg-[#6D28D9] cursor-pointer'>
                <img src="/exressjs.png" className='w-[40px]' alt="" />
                <p className='text-[#e6e0ef] text-[16px]  font-[font300]'>Expressjs</p>
            </span>
            <span className='flex items-center  w-fit px-5 py-[2px]  rounded-2xl border  bg-white/10 backdrop-blur-xl
            shadow-[0_4px_40px_rgba(255,255,255,0.15)]
             border-white/20 
            hover:shadow-[0_4px_60px_rgba(255,255,255,0.3)]
            transition hover:bg-[#6D28D9] gap-x-2 cursor-pointer'>
                <img src="/tailwindcss.png" className='w-[16px]' alt="" />
                <p className='text-[#e6e0ef] text-[16px]  font-[font300]'>Tailwindcss</p>
            </span>
        </div>
 </div>
</div>
    </div>
)
}

export default Project3