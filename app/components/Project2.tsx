import React, { useState } from 'react'

export default function Project2() {
        const [Imageanimate,setImageanimate]=useState(false)
    
  return (
    <div className=' z-50 project2 '>
        <div className='project2-2 opacity-25 mt-28 w-full flex lg:flex-row flex-col gap-y-7 lg:gap-y-0 gap-x-10 2xl:w-[1200px] px-20 mb-10'>
 <div className=' backdrop-blur-xl
            shadow-[0_4px_40px_rgba(255,255,255,0.15)]
            border border-white/20 
            hover:shadow-[0_4px_60px_rgba(255,255,255,0.3)]
            transition  p-3  rounded-2xl lg:w-[60%] w-full bg-[#6D28D9]/50 max-h-[450px] '>
  <img src={`${Imageanimate==false?"/compain1.1.jpeg":"/comapin1.2.jpeg"}`} alt="" className={`  rounded-2xl object-cover h-[420px] w-[420px] w-full ${Imageanimate==false?"duration-1000":""}`} onMouseEnter={()=>setImageanimate(true)} onMouseLeave={()=>setImageanimate(false)} />

 </div>
 <div className='lg:w-[40%] w-full lg:ml-12 z-50 bg-black  '>
    
        <h3 className='text-[#e6e0ef]   text-[35px] font-[font700]'>Google Ads Campaign – Home Appliance Repair Services (Saudi Arabia)</h3>
        <p className='text-gray-200 text-[15px] mt-2 font-normal font-[font300] '>Google Ads Campaign – Home Appliance Repair Services (Saudi Arabia)

Is project mein main ne Saudi Arabia (Riyadh) ke liye Google Ads Search Campaign manage ki, jo home appliance repair services (washing machine, refrigerator, AC, etc.) ke liye run ki gayi. Campaign ka primary goal high-intent customers se quality leads generate karna tha.

Key Highlights:

Targeted service-based keywords (repair & maintenance focused)

Location-based targeting (Riyadh)

Optimized ad copies for local service searches

Budget & bid optimization for cost control

Continuous monitoring and performance optimization

Campaign Results:

111 Clicks

5.96K Impressions

Optimized Reach & Visibility

Improved service inquiries through search traffic

Outcome:
Is campaign ne brand visibility increase ki aur ready-to-convert users ko target kiya jo actively home appliance repair services search kar rahe thay.</p>
        
 </div>
</div>
    </div>
  )
}
