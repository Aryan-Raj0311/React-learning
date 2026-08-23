import { useState } from 'react'
import './App.css'
import Chai from './Chai'

function App() {
  const username = "ARYAN"
// fragment bala concept ki js me ek hi tag return kr skte hai par fragment bna ke kar dona
  return (
  <>
  <Chai />
  <h1>hello World {username}</h1>
  <h2>chai in react</h2>
  </>
  )
}

export default App
