import React from 'react'
import { useState } from 'react';
import { done, copy } from '../assets/icons';

const CopyToClipboard = () => {
  const [copied, setCopied] = useState(false);
  const textToCopy = "GqjL1tmnzd8pgc7JCor4JNHZ8MbjRNUag4g9m8GMpump";

  const copyText = () => {
    navigator.clipboard.writeText(textToCopy).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000); // Reset the button text after 2 seconds
    });
  };

  return (
    <div className='flex items-center font-comic'>
      <div className='bg-white flex items-center text-xs md:text-base font-semibold gap-1 text-black border-2 md:px-4 py-2  border-black rounded-full'>
        <span className='mr-4'>{textToCopy}</span>
      </div>

      <button onClick={copyText}>
        {copied ? <div 
        className='bg-white z-20 -ml-5 mt-8 flex items-center font-semibold gap-1 text-black border-2 px-4 py-2  border-black rounded-[5px] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]'>
          <img src={done} alt="" className='inline'/>
        </div> : 
        <div 
        className='bg-white z-20 -ml-5 mt-10 flex items-center font-semibold gap-1 text-black border-2 px-4 py-2  border-black rounded-[5px] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]'>
          <img src={copy} alt="" className='inline' />
        </div>}
      </button>
      
      {/* <button onClick={copyText}>
        {copied ? 'Copied' : 'Copy'}
      </button> */}
    </div>
  );
};

export default CopyToClipboard;