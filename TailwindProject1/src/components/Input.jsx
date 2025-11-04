import React from 'react';

export function Input({
    bithyear,
    placeholder,
    type,
    setBirthyear
}){
    return(
        <>
        <input 
          placeholder={placeholder}
          type={type}
          className='mt-3 p-3 font-semibold w-65 bg-white/10 backdrop-blur-md border border-white/30 rounded-xl text-white text-xs' 
          value={bithyear}
          onChange={(e) => setBirthyear(e.target.value)}
        />
        </>
    )
}