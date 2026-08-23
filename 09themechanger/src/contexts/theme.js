import React from "react";
import { createContext , useContext } from "react";

export const ThemeContext = createContext({
    themeMode: "light",
    darkTheme:() =>{},
    lightTheme:() =>{},
})

export const ThemeProvider = ThemeContext.Provider

// hook hai custom
export default function useTheme(){
    return useContext(ThemeContext)
}

//abb humlog bass useTheme hi import baaki usme ThemeContext ka sb kuch toh bo de hi rha hai humlog ko na