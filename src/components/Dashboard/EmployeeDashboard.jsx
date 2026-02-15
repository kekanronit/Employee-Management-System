import React from 'react'
import Header from '../../others/Header'
import NewTask from '../../others/NewTask'
import TaskList from '../../components/TaskList/TaskList'

const EmployeeDashboard = (props) => {
  return (
    <div className='min-h-screen w-full p-4 sm:p-6 md:p-10 bg-[#1C1C1C] text-white'>
       <Header changeUser={props.changeUser} data={props.data}/>
       <NewTask data={props.data}/>
       <TaskList data={props.data}/>
    </div>
    

  )
}




export default EmployeeDashboard