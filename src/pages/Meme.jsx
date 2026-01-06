import React from 'react'
import { slideglitch1,slideglitch2,slideglitch3,slideglitch4,slideglitch5,slideglitch6,slideglitch7,slideglitch8,slideglitch9,slideglitch10} from '../assets/jpegs';

const Meme = () => {
  return (
    <div className=' bg-indigo-400 '>
          <div className='relative container p-6 mx-auto'>
            <div className='justify-center items-center pt-4 flex'>
              <div>
                <h2 className='text-6xl  md:text-8xl text-white text-center'>Glitch Effects</h2>
                <div>
                <div className="grid grid-cols-3 md:grid-cols-5 gap-4 pt-12 justify-center align-center ">
                    <img src={slideglitch1} alt="Image 1" className="w-full h-auto object-cover rounded-md" />
                    <img src={slideglitch2} alt="Image 2" className="w-full h-auto object-cover rounded-md" />
                    <img src={slideglitch3} alt="Image 3" className="w-full h-auto object-cover rounded-md" />
                    <img src={slideglitch4} alt="Image 4" className="w-full h-auto object-cover rounded-md" />
                    <img src={slideglitch5} alt="Image 5" className="w-full h-auto object-cover rounded-md" />
                    <img src={slideglitch6} alt="Image 6" className="w-full h-auto object-cover rounded-md" />
                    <img src={slideglitch7} alt="Image 7" className="w-full h-auto object-cover rounded-md" />
                    <img src={slideglitch8} alt="Image 8" className="w-full h-auto object-cover rounded-md" />
                    <img src={slideglitch9} alt="Image 9" className="w-full h-auto object-cover rounded-md" />
                    <img src={slideglitch10} alt="Image 10" className="w-full h-auto object-cover rounded-md" />
                </div>
                </div>

                <div className='justify-center items-center flex pt-12'>
                <div className="bg-white flex items-center font-semibold inline-flex gap-1 text-black border-2 px-4 py-2  border-black rounded-md shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-hover-custom hover:transform hover:translate-custom cursor-pointer">
                    <div className='text-black font-bold text-xl md:text-2xl'>
                        Make your Glitch Profile Picture
                    </div>

                </div>
                </div>
                
              
              
              </div>

            </div>


          </div>
        </div>
  )
}

export default Meme