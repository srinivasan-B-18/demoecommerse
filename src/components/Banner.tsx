import Image from 'next/image'
import React from 'react'
import banner from "@/assets/benner3.jpg"

const Banner = () => {
  return (
    <div className='relative'>
        <div className='relative h-screen overflow-hidden'>
          <div className='bg-black/40 absolute z-10 inset-0'></div>
            <Image src={banner} alt="" className='w-full h-full object-cover object-bottom'/>
        </div>
        <div className='absolute inset-0 z-30 text-white flex flex-col gap-6 justify-center items-center'>
          <h1 className='text-5xl md:text-8xl font-semibold bg-linear-to-l from-green-300 to-green-800 bg-clip-text text-transparent uppercase tracking-widest'>Lacoste</h1>
          <h2 className='text-xl md:text-5xl uppercase'>Summer Collection 2026</h2>
          <p className='text-xl'>Up to 40% OFF on selected styles.</p>
          <div>
            <button className='p-3 px-8 bg-green-800 uppercase text-sm font-semibold tracking-widest rounded-sm'>explore now</button>
          </div>
        </div>
    </div>
  )
}

export default Banner