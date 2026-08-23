// login hai humlog ko data bhejna bhi hai toh bohot chiz kaam me leni hogi

import React  from 'react'
import { useState , useContext} from "react"
import UserContext from '../context/UserContext'

function Login() {
    const [username , setUsername] = useState('')
    const [password , setPassword] = useState('')

    // jo userContext ke andar value hai usko fetch karenge abb uske liye help krta hai useContext

    const {setUser} = useContext(UserContext)

    const handleSubmit = (e) =>{
        e.preventDefault()
        setUser({username,password})
    }

  return (
    <div>
        <h2>Login</h2>
        <input 
        value={username}
        onChange={(e) =>{
            return setUsername(e.target.value)
        }}
        type="text"
        placeholder='username' 
        />

        {" "}
        <input
        value={password}
        onChange={(e) => setPassword(e.target.value)} 
        type="text" 
        placeholder='password'/>
        <button onClick={handleSubmit}>Submit</button>
    </div>
  )
}

export default Login