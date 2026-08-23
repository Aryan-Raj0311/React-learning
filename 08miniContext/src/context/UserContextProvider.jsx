import React from "react";
import UserContext from "./UserContext";

// children (generic naam) is not a magic jo bhi aa rha hai bass usko pass kar rhe hai aage


const UserContextProvider = ({children}) => {
    const [user , setUser] = React.useState(null)
    return(
        <UserContext.Provider value={{user,setUser}}>
        {children}
        </UserContext.Provider>
    )
}

export default UserContextProvider 