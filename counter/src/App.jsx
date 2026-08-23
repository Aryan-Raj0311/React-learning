import { useState } from 'react'

import './App.css'

function App() {

  let [counter , setCounter] =useState(15)

 // let counter = 15;
  const addvalue = ()=>{
    console.log("Clicked",counter);
    //counter = counter+1;
    if(counter < 20){
        // setCounter(counter+1)
        // setCounter(counter+1)
        // setCounter(counter+1)
        // setCounter(counter+1)
        // setCounter(counter+1)

        setCounter(prevCounter => prevCounter+1)
        setCounter(prevCounter => prevCounter+1)
        setCounter(prevCounter => prevCounter+1)
        setCounter(prevCounter => prevCounter+1)
        setCounter(prevCounter => prevCounter+1)
    }
    
  }

  const removeValue=()=>{
    console.log("Clicked",counter);
    // counter = counter - 1;
  if(counter >0){
    setCounter(counter-1)
  }
  }
  return (
    <>
   <div className='bg-slate-900 w-full h-full font-serif text-center text-xl text-cyan-50'>
     <h1 className='font-serif text-center'>chai aur react</h1>
    <h2 className='border border-gray-600 '>Counter value: {counter}</h2>
    <button
     onClick={addvalue}
    >add value {counter}</button>
    <br />
    <button
     onClick={removeValue}
    >remove value {counter}</button>
   </div>
    </>
  )
}

export default App
