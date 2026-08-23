import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import Layout from './Layout.jsx'
import About from './components/About/About.jsx'
import Home from "./components/Home/Home";
import Contact from './components/Contact/Contact.jsx'
import User from './components/User/User.jsx'
import GitHub, { githubInfolder } from './components/GitHub/GitHub.jsx'

// const router = createBrowserRouter([
//   {
//     path:'/',
//     element: <Layout />,
//     children: [
//       {
//         path: "",
//         element:<Home />
//       },
//       {
//         path: "about",
//         element:<About/>
//       },
//       {
//         path:"contact",
//         element:<Contact />
//       }
//     ]
//   }
// ])

{/* <Route path='/' element={<Layout />}>  yeh jo hai main path hai*/}

const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path='/' element={<Layout />}> 
        <Route path='' element={<Home />}/>
        <Route path='about' element={<About />}/>
        <Route path='contact' element={<Contact />}/>
        <Route path='user/:userid' element={<User />}/>
        <Route 
        loader = {githubInfolder}
        path='GitHub' 
        element ={<GitHub/>} />
      </Route>
    )
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <BrowserRouter>
      <App />
    </BrowserRouter> */}
    {/* Router bna rhe hai */}
    <RouterProvider router={router}/>
  </StrictMode>,
)
