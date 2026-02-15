import React, { useState } from 'react'
// import { use } from 'react'

const CreateTask = () => {

  const [taskTitle , setTaskTitle] = useState('')
  const [taskDescription , setTaskDescription] = useState('')
  const [taskDate , setTaskDate] = useState('')
  const [assignTo , setAssignTo] = useState('')
  const [category , setCategory] = useState('')

  const [newTask , setNewTask] = useState({})

  const submitHandler = (e) =>{
    e.preventDefault()

    const taskData = {taskTitle,taskDescription,taskDate,category,active:false,newTask:true,failed:true,completed:false}
    setNewTask(taskData)
    
    const data = JSON.parse(localStorage.getItem('employees'))

      data.forEach(function (elem){
        if(assignTo === elem.firstName){
          elem.tasks.push(taskData)
          elem.taskCount.newTask += 1
          console.log('Task added to:', elem);
          
          // Update loggedInUser if the task was assigned to them
          const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'))
          if(loggedInUser && loggedInUser.data && loggedInUser.data.firstName === elem.firstName){
            loggedInUser.data = elem
            localStorage.setItem('loggedInUser', JSON.stringify(loggedInUser))
          }
        }
      })
      console.log(data);
      
      // Save updated data back to localStorage
      localStorage.setItem('employees', JSON.stringify(data))

      setTaskTitle('')
      setTaskDescription('')
      setTaskDate('')
      setAssignTo('')
      setCategory('')
    }

    
    

    // setAssignTo("")
    // setCategory('')
    // setTaskDate('')
    // setTaskTitle('')
    // setTaskDescription('')

    

  


  return (
    <div className='my-6'>
        <form onSubmit={(e) => {
          submitHandler(e)
        }} className='flex flex-col lg:flex-row w-full items-start justify-between gap-4 lg:gap-6'>
         
          <div className='w-full lg:w-1/2'>
          <div >
            <h3 className='text-xs sm:text-sm text-gray-300 mb-0.5'>Task Title</h3>
          <input value={taskTitle}
          onChange={(e) => {
            setTaskTitle(e.target.value)
          }}
          className='text-xs sm:text-sm py-1 px-2 w-full rounded outline-none bg-transparent border-[1px] border-gray-500 mb-4' type="text" placeholder='Make a UI design for the dashboard' />
          </div>
         
         <div>
           <h3 className='text-xs sm:text-sm text-gray-300 mb-0.5'>Date</h3>
          <input 
          value={taskDate}
          onChange={(e) => {
            setTaskDate(e.target.value)
          }}
          className='text-xs sm:text-sm py-1 px-2 w-full rounded outline-none bg-transparent border-[1px] border-gray-500 mb-4' type="date" />
         </div>

          <div>
            <h3 className='text-xs sm:text-sm text-gray-300 mb-0.5'>Assign To</h3>
          <input value={assignTo}
          onChange={(e) => {
            setAssignTo(e.target.value)
          }}
          className='text-xs sm:text-sm py-1 px-2 w-full rounded outline-none bg-transparent border-[1px] border-gray-500 mb-4' type="text" placeholder='Employee Name'/>
          </div>

          <div>
            <h3 className='text-xs sm:text-sm text-gray-300 mb-0.5'>Category</h3>
          <input value={category}
          onChange={(e) => {
            setCategory(e.target.value)
          }}
          
          className='text-xs sm:text-sm py-1 px-2 w-full rounded outline-none bg-transparent border-[1px] border-gray-500 mb-4' type="text" placeholder='Design , Development etc' />
          </div>

          </div>

           <div className='w-full lg:w-1/2'>
            <h3 className='text-xs sm:text-sm text-gray-300 mb-0.5'>Description</h3>
          <textarea value={taskDescription}
          onChange={(e) => {
            setTaskDescription(e.target.value)
          }}
          className='text-xs sm:text-sm py-1 px-2 w-full rounded outline-none bg-transparent border-[1px] border-gray-500 mb-4 h-32 sm:h-40 resize-none' name="" id="" cols="" rows=""></textarea>
          </div>
          
        </form>
        <div className='w-full lg:w-auto'>
          <button onClick={(e) => {
          submitHandler(e)
        }} className='bg-emerald-500 py-2 sm:py-3 hover:bg-emerald-600 px-4 sm:px-5 rounded text-xs sm:text-sm mt-4 w-full lg:w-32 transition'>Create Task</button>
        </div>
      </div>
  )
}

export default CreateTask