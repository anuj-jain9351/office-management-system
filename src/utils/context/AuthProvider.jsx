import React, { createContext, useEffect } from 'react'
import { useState } from 'react'
import { getLocalStorage } from '../utils/localStorage'


export const AuthContext = createContext()

const AuthProvider = ({children}) => {
 const [userData,setUserData] = useState(getLocalStorage())

useEffect(()=>{
   const {employee,admin} = getLocalStorage()
   setUserData({employee,admin})
},[])

    
    return (
    <div>
        <AuthContext.Provider value={{userData,setUserData}} >
          {children}
        </AuthContext.Provider>
      
    </div>
  )
}

export default AuthProvider
