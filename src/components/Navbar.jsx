import { useState } from 'react'
import Button from './Button';
import { telegram, twitter, pulse, tiktok, instagram } from '../assets/icons';



const Navbar = () => {
  const [toggle, setToggle] = useState(false);
  const [activeLink, setActiveLink] = useState("home");

  return (
    
    <nav className={`fixed flex left-1/2 transform -translate-x-1/2 w-[90%] md:w-[60%]  justify-between items-center text-center px-6 py-3 bg-white border-2  border-black rounded-md  z-20 shadow-md  `}>
      <div>
        <h1 className='text-xl md:text-3xl font-semibold'>$ORCA</h1>
      </div>


      <div className='items-center gap-4 hidden md:flex'>
        <a href="https://t.me/TheWhaleKillerOrca" target="_blank" rel="noopener noreferrer">
        <div className="bg-white text-black border-[1px] p-2 border-black rounded-full shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all duration-150 cursor-pointer">
          <img src={telegram} alt="" />
        </div>
        </a>
        
        <a href="https://x.com/TheKillerWhaleX" target="_blank" rel="noopener noreferrer">
          <div className="bg-white text-black border-[1px] p-2 border-black rounded-full shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all duration-150 cursor-pointer">
            <img src={twitter} alt="" />
          </div>
        </a>
        
        <a href="https://axiom.trade/meme/7fiznA1uuyN1fSdH9PRRZwwibmKe2nivGGy5HL7PjyDj?chain=sol" target="_blank" rel="noopener noreferrer">
        <div className="bg-white flex items-center font-semibold gap-1 text-black border-2 px-4 py-2 border-black rounded-md shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all duration-150 cursor-pointer">
          <div className='text-black'>
            Buy Now 
          </div>
          <div>
            <img src={pulse} alt="" />
          </div>
        </div>
        </a>

      </div>

      <a href="https://axiom.trade/meme/7fiznA1uuyN1fSdH9PRRZwwibmKe2nivGGy5HL7PjyDj?chain=sol" target="_blank" rel="noopener noreferrer" className='flex md:hidden'>
        <div className="bg-white flex items-center font-semibold gap-1 text-black border-2 px-4 py-2 border-black rounded-md shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all duration-150 cursor-pointer">
          <div className='text-black'>
            Buy Now 
          </div>
          <div>
            <img src={pulse} alt="" />
          </div>
        </div>
        </a>
      

    </nav>
  )
}

export default Navbar