import React from 'react';
import { noodle } from '../assets/icons';

const Card = ({ title, cardtitle, header, header2, descriptionone, descriptiontwo, imageUrl, children }) => {
  return (
    <div className='pb-12 md:pb-0'>
        <div className='pb-3 text-center md:text-left'>
          {title && (
            <div className='py-3 px-6 border-2 items-center justify-center text-center rounded-full inline-flex border-black '>
              <h1 className="font-bold  text-3xl ">{title}</h1>
            </div>
            
          )}
        </div>
        <div className="max-w-lg bg-white flex items-center font-semibold gap-1 text-black border-2 md:px-4 md:py-2  border-black rounded-[5px] shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] ">
          {/* {imageUrl && (
           <img className="w-full" src={imageUrl} alt="Card image" />
        )} */}
        <div className="px-6 py-4">

            {cardtitle && (
              <h1 className="font-bold text-xl text-center">{cardtitle}</h1>
            )}
            
            {descriptionone && (
              <div className=' gap-2'>
                
                <div className=' inline-flex items-center gap-2'>
                  <img src={noodle} alt="" className='w-[20px] '/>
                  <h2 className='text-black-700 text-lg '>{header} </h2>
                </div>
                <div className='description'>
                  <p className="text-gray-700 text-base pl-8">{descriptionone}</p>
                </div>
                
              </div>
              
                
            )}
            {descriptiontwo && (
              <div className=' gap-2'>
                <div className=' inline-flex items-center gap-2'>
                  <img src={noodle} alt="" className='w-[20px] '/>
                  <h2 className='text-black-700 text-lg '>{header2} </h2>
                </div>
                <div className='description'>
                  <p className="text-gray-700 text-base pl-8">{descriptiontwo}</p>
                </div>
              </div>
                
            )}
            {children && (
                <div className="mt-4">{children}</div>
            )}
        </div>
    </div>
    </div>
  );
};

export default Card;
