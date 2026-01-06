
import Navbar from '../components/Navbar';
import { dexscreenBlack, raydium, dextool2, orca1, orca2, orca3, somb, somb1, somb2, somb3, somb4, somb5, sombbg } from '../assets/jpegs';
import { twitter, telegram, tiktok, instagram } from '../assets/icons';
import CopyToClipboard from '../components/CopyandPaste';
import Mymarquee from '../components/Marquee';
import Marqueetwo from '../components/Marqueetwo';
import Roadmap from './Roadmap';


const Hero = () => {
  return (
    <div className="w-full bg-cover bg-center flex flex-col relative" id='about'>
        {/* Video Background */}
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover z-0"
        >
          <source src={orca3} type="video/mp4" />
        </video>
        {/* Overlay for better readability */}
        <div className="absolute top-0 left-0 w-full h-full bg-black/50 z-0"></div>
        
        <div className='flex-grow min-h-screen relative z-10'>
          <div className='relative container p-6 mx-auto'>
            <Navbar/>
            
            <div className='container flex flex-col lg:flex-row md:px-6 mx-auto items-center justify-center  space-y-0 md:space-y-0 pt-24'>
              {/* LeftSide-Bar */}
              <div className='flex flex-col lg:w-1/2 mb-3 space-y-6 lg:space-y-6  '>
                <h1 className='text-6xl md:text-9xl text-white text-center'>
                  $ORCA
                </h1>
                <div className='w-[100%]'>
                  <h1 className='text-white text-xl lg:text-2xl font-semibold tracking-wide text-center'>The Whale Killer. There is no good without bad. No light without dark. ~ Orca.</h1>
                  
                </div>

                <div className='hidden md:flex md:px-6 items-center justify-center gap-6'>
                  <img src={orca1} alt="" className='w-[250px] h-[250px] lg:w-[300px] lg:h-[300px] rounded-full border-[6px] border-[#3B82F6] object-cover' />
                  <img src={orca2} alt="" className='w-[280px] h-[280px] lg:w-[350px] lg:h-[350px] rounded-full border-[6px] border-[#3B82F6] object-cover' />
                  <img src={orca1} alt="" className='w-[250px] h-[250px] lg:w-[300px] lg:h-[300px] rounded-full border-[6px] border-[#3B82F6] object-cover' />
                  {/* <Marqueetwo/> */}
                </div>
                <div className='flex md:hidden items-center justify-center px-4'>
                  
                 <img src={orca2} alt="" className='w-[280px] h-[280px] rounded-full border-[6px] border-[#3B82F6] object-cover'/>
                </div>

            
                
                <div className='md:hidden flex justify-center '>
                  <div>
                  <h1 className='text-32xl text-white text-3xl'>Community :</h1>
                  <div className='flex space-x-3 items-center justify-center'>
                    <a href="https://t.me/TheWhaleKillerOrca" target="_blank" rel="noopener noreferrer">
                    <div className="bg-white text-black border-[1px] p-2 border-black rounded-md shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-hover-custom hover:transform hover:translate-custom cursor-pointer">
                      <img src={telegram} alt=""className='w-[25px] h-[25px]' />
                    </div>
                    </a>
                    <a href="https://x.com/TheKillerWhaleX" target="_blank" rel="noopener noreferrer">
                    <div className="bg-white text-black border-[1px] p-2 border-black rounded-md shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-hover-custom hover:transform hover:translate-custom cursor-pointer">
                      <img src={twitter} alt=""className='w-[25px] h-[25px]' />
                    </div>
                    </a>


                  
                    
                  </div>
                  </div>
                  
                </div>
                <div className=' justify-center'>
                  <div className='items-center justify-center flex '>
                    {/* <h1 className='text-3xl text-white'>Órale! You met dog wif hat but have you met his second cousins friend  Chihuahua wif $Sombrero</h1> */}
                    <CopyToClipboard/>
                  </div>
                  

                </div>
                <div className='flex items-center justify-center'>
                  <div className=' items-center '>
                  <h1 className='text-3xl text-white'>Buy Now🔥:</h1>
                  <div className='flex space-x-3 justify-center'>
                    <a href="https://dexscreener.com/solana/7fizna1uuyn1fsdh9prrzwwibmke2nivggy5hl7pjydj" target="_blank" rel="noopener noreferrer">
                    <div className="bg-white text-black border-[1px] p-2 border-black rounded-md shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-hover-custom hover:transform hover:translate-custom cursor-pointer">
                      <img src={raydium} alt=""className='w-[25px] h-[25px]' />
                    </div>
                    </a>
                    <a href="https://dexscreener.com/solana/7fizna1uuyn1fsdh9prrzwwibmke2nivggy5hl7pjydj" target="_blank" rel="noopener noreferrer">
                    <div className="bg-white text-black border-[1px] p-2 border-black rounded-md shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-hover-custom hover:transform hover:translate-custom cursor-pointer">
                      <img src={dexscreenBlack} alt=""className='w-[25px] h-[25px]' />
                    </div>
                    </a>
                    <a href="https://axiom.trade/meme/7fiznA1uuyN1fSdH9PRRZwwibmKe2nivGGy5HL7PjyDj?chain=sol" target="_blank" rel="noopener noreferrer">
                    <div className="bg-white text-black border-[1px] p-2 border-black rounded-md shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-hover-custom hover:transform hover:translate-custom cursor-pointer">
                      <img src={dextool2} alt=""className='w-[25px] h-[25px]' />
                    </div>
                    </a>
                  </div>
                  </div>
                  
                </div>
              </div>
            </div>
          </div>
          {/* <div className=''>
            <Mymarquee/>
         
            
          </div> */}
 
        </div>
    </div>
  )
}

export default Hero;