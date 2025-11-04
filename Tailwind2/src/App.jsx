import React from 'react';
import './App.css'
import { useRef } from 'react';

function App() {

  const ref1= useRef();
  const ref2= useRef();
  const ref3= useRef();
  const ref4= useRef();
  const ref5= useRef();
  const ref6= useRef();

  return (
    <>
      <div className='bg-blue-950 w-screen h-screen flex justify-center items-center'>
        <SubTopics referance={ref1} 
          onDone={()=>{
            ref2.current.focus()
          }}
          onBack={()=>{
            ref1.current.focus()
          }}
        />
        <SubTopics referance={ref2} 
          onDone={() =>{
            ref3.current.focus()
          }}
          onBack={()=>{
            ref1.current.focus()
          }}
        />
        <SubTopics referance={ref3} 
          onDone={() =>{
            ref4.current.focus()
          }}
          onBack={()=>{
            ref2.current.focus()
          }}

        />
        <SubTopics referance={ref4} 
          onDone={() =>{
            ref5.current.focus()
          }}
          onBack={()=>{
            ref3.current.focus()
          }}
        />
        <SubTopics referance={ref5} 
          onDone={() =>{
            ref6.current.focus()
          }}
          onBack={()=>{
            ref4.current.focus()
          }}
        />
        <SubTopics referance={ref6}
        onBack={() => ref5.current.focus()}
        />
        
      </div>
    </>
  )
}

function SubTopics({referance, onDone, onBack}){
  const handleChange = (e) => {
    if (e.target.value) {
      onDone?.(); // Move to next ref if something typed
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Backspace' && !e.target.value) {
      onBack?.(); // Go to previous ref if empty
    }
  };

  return(
    <>
    <input 
      ref={referance} 
      type='text'  
      maxLength="1" 
      onChange={handleChange}
      onKeyDown={handleKeyDown}
      className='w-[40px] h-[50px] bg-blue-900 rounded-2xl text-white p-4 outline-none m-1'
    />
    </>
  )
}

export default App
