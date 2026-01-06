import React from 'react'
import Marquee from 'react-fast-marquee'
import { twitter } from '../assets/icons'
import { yo1, yo2, yo3,} from '../assets/jpegs';
import { seperatorIcon } from '../assets/icons'

const Mymarquee = () => {
  return (
    <div className='bg-[#b5b0af] py-6'>
      <Marquee speed={30} gradient={false}>
        <div className='flex gap-6 px-3'>
          <img src={yo1} alt="" className='w-[100px] h-[100px] rounded-full border-[4px] border-[#8B7355] object-cover'/>
          <img src={yo2} alt="" className='w-[100px] h-[100px] rounded-full border-[4px] border-[#8B7355] object-cover'/>
          <img src={yo3} alt="" className='w-[100px] h-[100px] rounded-full border-[4px] border-[#8B7355] object-cover'/>
          <img src={yo1} alt="" className='w-[100px] h-[100px] rounded-full border-[4px] border-[#8B7355] object-cover'/>
          <img src={yo2} alt="" className='w-[100px] h-[100px] rounded-full border-[4px] border-[#8B7355] object-cover'/>
          <img src={yo3} alt="" className='w-[100px] h-[100px] rounded-full border-[4px] border-[#8B7355] object-cover'/>
          <img src={yo1} alt="" className='w-[100px] h-[100px] rounded-full border-[4px] border-[#8B7355] object-cover'/>
          <img src={yo2} alt="" className='w-[100px] h-[100px] rounded-full border-[4px] border-[#8B7355] object-cover'/>
          <img src={yo3} alt="" className='w-[100px] h-[100px] rounded-full border-[4px] border-[#8B7355] object-cover'/>
          <img src={yo1} alt="" className='w-[100px] h-[100px] rounded-full border-[4px] border-[#8B7355] object-cover'/>
          <img src={yo2} alt="" className='w-[100px] h-[100px] rounded-full border-[4px] border-[#8B7355] object-cover'/>
          <img src={yo3} alt="" className='w-[100px] h-[100px] rounded-full border-[4px] border-[#8B7355] object-cover'/>
        </div>
      </Marquee>
    </div>
  )
}

export default Mymarquee;