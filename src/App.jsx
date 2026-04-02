import React, {  useContext, useEffect, useState } from 'react'
import Login from './components/Auth/Login'
import Employdashboard from './components/Dashboard/Employdashboard'
import Header from './components/Author/Header'
import Admindashboard from './components/Dashboard/Admindashboard'
import { AuthContext } from './context/AuthProvider'
import { setLocalStorage } from './utils/localStorage'



const App = () => {
  const [user,setUser] = useState(null)
  const[lockdinUserData,setLockdinUserData] = useState(null)

  
  const authData = useContext(AuthContext)
 
  useEffect(()=>{
    setLocalStorage()
    const LogdineUser = localStorage.getItem("LogdineUser")
    if(LogdineUser){
      const data = JSON.parse(LogdineUser)
            setUser(data.role)
            setLockdinUserData(data.data)
    }
  },[])
  
  const handlesubmit = (email,password)=>{
  
  if(authData){

const admin = authData?.userData?.admin?.find(
  (e) => e.email === email && e.password === password
);      
    if(admin){
        setUser('admin')
        setLockdinUserData(admin)
        localStorage.setItem("LogdineUser",JSON.stringify({role:"admin", data:admin}))

    return;
    }
  
const employee = authData?.userData?.employee?.find(
  (e) => e.email === email && e.password === password
);
    if(employee){
    setUser('employee')
    setLockdinUserData(employee)
    localStorage.setItem("LogdineUser",JSON.stringify({role:"employee", data:employee}))

    return;
  }}}
  
  return (
    <div>
        {!user ?<Login handleLogin={handlesubmit}/>:""}
        {user == 'admin' && <Admindashboard changeUser={setUser} data={lockdinUserData}  setData={setLockdinUserData} />}
        {user == 'employee' && <Employdashboard changeUser={setUser} data={lockdinUserData} setData={setLockdinUserData}/>}
    </div>
  )
}

export default App
