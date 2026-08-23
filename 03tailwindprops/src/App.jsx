import { useState } from 'react'

import './App.css'
import Card from './components/Card'

function App() {
  const [count, setCount] = useState(0)

  let myObje = {
    name: "Aryan",
    age : 20
  }

  let newArr = [1,2,3,4]

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center flex-col ">
      <h1 className="bg-green-700 text-white p-4 rounded-xl w-[210px] text-center text-lg font-bold mb-4">
        Tailwind
      </h1>
      <Card userName="Chai aur code" nameGhost = "Donald Trump" someObj = {myObje} Arry = {newArr}/>
      <Card userName="Price" nameGhost = "American ghost"/>
    </div>
  )
}

export default App
