import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [color,setColour] = useState("black")

  return (
    <div className='w-full h-screen duration-200 flex flex-col justify-end items-center'
      style={{background: color}}
    >
      <div className='bg-slate-400 w-[800px] h-[50px] rounded-xl mb-11 flex flex-row items-center shadow-md justify-between'>
            {/* buttons */}
            <button onClick={()=>setColour("red")} className='bg-red-500 w-fit px-5 text-white ml-4 border rounded-lg border-red-500 transition-all duration-150 hover:bg-red-600 shadow-lg'>Red</button>
            <button onClick={()=> setColour("purple")} className='bg-purple-700 w-fit px-5 text-white ml-4 border rounded-lg border-purple-700 transition-all duration-150 hover:bg-purple-800 items-center'>Purple</button>
            <button onClick={()=>setColour("lavender")} className='bg-purple-300 w-fit px-5 text-white ml-4 border rounded-3xl border-purple-300 transition-all duration-150 hover:bg-purple-400 items-center'>Lavender</button>
            <button onClick={()=>setColour("blue")} className='bg-blue-700 w-fit px-5 text-white ml-4 border rounded-lg border-blue-700 transition-all duration-150 hover:bg-blue-800 items-center'>Blue</button>
            <button onClick={()=>setColour("green")} className='bg-green-700 w-fit px-5 text-white ml-4 border rounded-lg border-green-700 transition-all duration-150 hover:bg-green-800 mr-3 items-center'>Green</button>
      </div>
       
    </div>
  )
}

export default App
