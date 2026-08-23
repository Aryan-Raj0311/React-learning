import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

//Aise isme bhi  function bna ke call ho rha hai 
//js pura tree ke jaisa kaam krta hai jaise custom me bna hua hai

function MyApp(){
  return(
    <h1>Hello guysss....</h1>
  )
}

//jo react custom banaye the
// const reactElement = {
//     type:'a',
//     props:{
//         href: 'https://google.com',
//         target:'_blank'
//     },
//     children:'Click me to visit google'
// }

// const anotherElement = (
//   <a href="https://google.com" target='_blank'>Visit google</a>
// )

const anotherUser = "chai aur react"

const reactElement = React.createElement(
  'a',
  {href: 'https://google.com',target:'_blank'},
  'Click me to visit google',
  anotherUser
  //ismme bhi hum log bass evluated expression hi pass kr skte hai if else bgaira nhi likh skte
)

createRoot(document.getElementById('root')).render(
  // <StrictMode>
   // <App />
   //<MyApp/>
    //aisee normal function  ke jaise bhi call kr skte hai
    //MyApp()
  // </StrictMode>,
  // anotherElement
 reactElement 
)
