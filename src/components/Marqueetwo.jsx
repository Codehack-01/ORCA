import Marquee from 'react-fast-marquee'
import { selfie1, selfie2,selfie3,selfie4,selfie5,selfie6, selfie7, selfie8,} from '../assets/jpegs';


const Marqueetwo = () => {
  return (
    <div className=''>
      <Marquee speed={50} direction='left'>
        <div className='flex gap-24 hidden lg:flex'>
          <img src={selfie1} className='w-[3%] h-[3%]' alt="" />
          <img src={selfie2} className='w-[3%] h-[3%]' alt="" />
          <img src={selfie3} className='w-[3%] h-[3%]' alt="" />
          <img src={selfie5} className='w-[3%] h-[3%]' alt="" />
          <img src={selfie4} className='w-[3%] h-[3%]' alt="" />

          <img src={selfie6} className='w-[3%] h-[3%]' alt="" />
          <img src={selfie7} className='w-[3%] h-[3%]' alt="" />
          <img src={selfie8} className='w-[3%] h-[3%]' alt="" />
          <img src={selfie7} className='w-[3%] h-[3%]' alt="" />
          
          
          


        
        </div>

        <div className='flex gap-24 lg:hidden'>
          <img src={selfie1} className='w-[7%] h-[7%]' alt="" />
          <img src={selfie2} className='w-[7%] h-[7%]' alt="" />
          <img src={selfie3} className='w-[7%] h-[7%]' alt="" />
          

        
        </div>
        
      </Marquee>
    </div>
  )
}

export default Marqueetwo;

