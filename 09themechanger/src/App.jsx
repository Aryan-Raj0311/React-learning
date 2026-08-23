import { useEffect, useState } from 'react'
import './App.css'
import { ThemeProvider } from './contexts/theme'
import Card from './components/Card'
import ThemeBtn from './components/ThemeBtn'


function App() {
  const [themeMode , setThemeMode] = useState("light")

  //piche jo theme me function hai bo kuch kar nhi rha hai humlog ko usko
  //  working banana hoga na toh yaha pe same name se define karo aur bna do wha automatic chl jayega

  const lightTheme = ()=>{
    setThemeMode("light")
  }

  const darkTheme = () => {
    setThemeMode("dark")
  }

  //actual change in theme

  useEffect(()=>{
    document.querySelector('html').classList.remove("light","dark")
    document.querySelector('html').classList.add(themeMode)
  }, [themeMode])

  return (
    <ThemeProvider value={{themeMode , darkTheme , lightTheme}}>
     <div className="flex flex-wrap min-h-screen items-center">
          <div className="w-full">
              <div className="w-full max-w-sm mx-auto flex justify-end mb-4">
                <ThemeBtn />
              </div>

              <div className="w-full max-w-sm mx-auto">
                  <Card />
              </div>
          </div>
      </div>
   </ThemeProvider> 
  )
}

export default App
