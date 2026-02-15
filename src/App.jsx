import React, { useContext, useEffect, useState } from 'react'
import Login from './components/Auth/Login.jsx'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard.jsx'
import AdminDashboard from './components/Dashboard/AdminDashboard.jsx'
//import { setLocalStorage } from './utils.jsx/localStorage.jsx'
//import { getLocalStorage } from './utils.jsx/localStorage.jsx'
import { AuthContext } from './context/AuthProvider.jsx'

const App = () => {

  const [User , setUser] = useState(null);
  const [loggerInUserData , setLoggedInUserData] = useState(null);
  const Authdata = useContext(AuthContext)
  

  useEffect(() => {
    const loggedInUser = localStorage.getItem('loggedInUser')
    if (loggedInUser) {
      const userData = JSON.parse(loggedInUser)
      setUser(userData.role)
      setLoggedInUserData(userData.data)
    }

    // Listen for storage changes
    const handleStorageChange = () => {
      const updatedUser = localStorage.getItem('loggedInUser')
      if (updatedUser) {
        const userData = JSON.parse(updatedUser)
        setLoggedInUserData(userData.data)
      }
    }

    window.addEventListener('storage', handleStorageChange)
    return () => window.removeEventListener('storage', handleStorageChange)
  }, [])

  const handleLogin = (email , password) => {
    
    if(email === "admin@example.com" && password === "123"){
      setUser("admin");
      localStorage.setItem('loggedInUser', JSON.stringify({ role: 'admin' }));
      
    }else if(Authdata){
      const employee = Authdata.employees.find((e)=> e.email === email && e.password === password)
      if(employee){
        setUser("employee");
        setLoggedInUserData(employee);
      localStorage.setItem('loggedInUser', JSON.stringify({ role: 'employee', data:employee }));
      }
      
    }
    else{
      console.log("INVALID data");
      
    }

  }



  // handleLogin("admin@example.com", "123");

    // useEffect(() => {
    //   // setLocalStorage();
    //   getLocalStorage();
    // })


  return (
    <>
    {!User ? <Login handleLogin={handleLogin}/> : null}
    {User === "admin" ? <AdminDashboard changeUser={setUser} /> : (User === "employee" ? <EmployeeDashboard changeUser={setUser}  data = {loggerInUserData} /> : null)}
    
    
    </>

   

  )
}

export default App