import React from 'react'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
// Dynamically cheeze pass kr rha hu 
import { Outlet } from 'react-router-dom'


function Layout() {
  return (
    <>
        <Header />
        {/* outlet likhne se header same footer same bass bich me chize alag kr skte hai */}
        <Outlet />
        <Footer />
    </>
  )
}

export default Layout