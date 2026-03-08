import React from 'react'
import Title from '../common/Title';
import img1 from "@/assets/collection1.jpg";
import img2 from "@/assets/collection2.jpg";
import Image from 'next/image';

const Collections = () => {
  return (
    <div className='p-5 md:p-10'>
      <Title title={"new summer collection"} des={"shop now"} />

      <div className='grid grid-cols-1 md:grid-cols-2 gap-10'>

        <div className='relative overflow-hidden group'>
          <Image
            src={img1}
            alt='img1'
            className='h-[400px] object-cover w-full'
          />

          <div className='absolute inset-0 bg-black/60 translate-x-full group-hover:translate-x-0 transition-transform duration-500 flex items-center justify-center'>
            <h1 className='text-white text-4xl'>LACOSTA</h1>
          </div>
        </div>

        <div className='relative overflow-hidden group'>
          <Image
            src={img2}
            alt='img2'
            className='h-[400px] object-cover w-full'
          />

          <div className='absolute inset-0 bg-black/60 translate-y-full group-hover:translate-y-0 transition-transform duration-500 flex items-center justify-center'>
            <h1 className='text-white text-4xl'>LACOSTA</h1>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Collections