import React from 'react'
import Project1 from './Project1'
import Project2 from './Project2'
import Project3 from './Project3'

function Work() {
  return (
    <div className='bg-[#000000]   pt-24   ' id='work'>
        <span className='flex justify-center'>
<h3 className='text-[40px] text-center text-[#e6e0ef] font-[font500] mb-10'>Projects</h3>
        </span>



<Project1/>

  <Project2/>
{/* <Project3/> */}

    </div>
  )
}

export default Work