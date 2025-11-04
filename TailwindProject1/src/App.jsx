import React, { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTv } from '@fortawesome/free-solid-svg-icons'
import { faUser, faCoffee } from '@fortawesome/free-solid-svg-icons'
import './App.css'
import { Button } from './components/Button'
import { Input } from './components/Input'

function App() {
  const [isClicked, setIsClicked] = useState(false);
  const [bithyear, setBirthyear] = useState("");
  const [error, setError] = useState("");
  
  const handleClick = async() => {
    if(!bithyear){
      setError("Please enter right value!")
    }
    setError("");
    
    setIsClicked(!isClicked)
    console.log({bithyear})
     
    
    await new Promise((resolve, reject) => {
      setTimeout(resolve,2000)
    })
    

    setIsClicked(false)
 
  }

  return (
    <>
     <div className="h-screen w-full bg-blue-950 m-0 pt-20">
      <div className='bg-blue-950  w-full h-120 flex flex-col justify-center items-center'>
        <div className='flex text-3xl justify-center align-middle pt-2 font-normal text-white' >
          <FontAwesomeIcon icon={faTv} className="text-white text-2xl pt-2 font-normal" />
          <p className='text-teal-500 ml-2 '>
            Webinar
          </p>.gg
        </div>

        <p className='font-semibold text-2xl text-white mt-20'>
          Verify your Age
        </p>
        <p className='text-gray-400 mt-15'>
          Please confirm your birth year. This data will not be stored.
        </p>
        
        {error && <p className="text-red-400 text-xs mt-2">{error}</p>}

        <Input placeholder={"Birth year"} type={"text"} setBirthyear={setBirthyear}/>
        <Button isClicked={isClicked} handleClick={handleClick} >Continue</Button>
     </div>
    
     </div>

    </>
  )
}


export default App
