import React from 'react'  // ✅ Add this line

function App() {
  return (
    // <h1 className="md:bg-blue-300 bg-amber-50 sm:bg-amber-800" >
    //   <div className='sm:grid sm:grid-cols-12 flex justify-between flex-col'>
    //     <div className='sm:col-span-4 text-orange-800' >HI RIDHHI</div>
    //     <div className='sm:col-span-4 text-amber-950'>HI ATISHA</div>
    //     <div className='sm:col-span-4 text-green-600'>HI PRERNA</div>
    //   </div>
    // </h1>
    

    //A GOOD SOLUTION WOULD BE:::::::::::::::::::::::
    <h1 className="md:bg-blue-300 bg-amber-50 sm:bg-amber-800" >
      <div className='grid grid-cols-12'>
        <div className='sm:col-span-4 col-span-12 text-orange-800' >HI RIDHHI</div>
        <div className='sm:col-span-4 col-span-12 text-amber-950'>HI ATISHA</div>
        <div className='sm:col-span-4 col-span-12 text-green-600'>HI PRERNA</div>
      </div>
    </h1>
  )
}

export default App
