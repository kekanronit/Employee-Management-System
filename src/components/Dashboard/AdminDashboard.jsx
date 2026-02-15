import React, { useContext } from 'react'
import Header from '../../others/Header'
import CreateTask from '../../others/CreateTask'
import AllTask from '../../others/AllTask'
import { AuthContext } from '../../context/AuthProvider'

const AdminDashboard = (props) => {
  const authData = useContext(AuthContext)
  
  return (
    <div className='min-h-screen w-full p-4 sm:p-6 md:p-10 bg-[#1C1C1C] text-white'>
      <Header changeUser={props.changeUser}/>
      <CreateTask data={authData}/>
      <AllTask/>

      
    </div>
  )
}

export default AdminDashboard