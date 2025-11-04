import React from 'react';

export function Button({
    children,
    handleClick,
    isClicked
}){
    return(
        <>
        <div className='mt-3'>
          <button className={`mt-3 p-3 font-semibold w-65  rounded-xl text-white cursor-pointer text-sm ${isClicked ? "bg-teal-500" : "bg-gray-500"}`}  
          onClick={handleClick}>
            {children}
          </button>
        </div>
        </>
    )
}