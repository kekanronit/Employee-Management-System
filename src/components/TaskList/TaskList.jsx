import React from 'react'
import AcceptTask from './AcceptTask'
import NewTask from './NewTask'
import CompleteTask from './CompleteTask'
import FailedTask from './FailedTask'

const TaskList = ({data}) => {
  return (
    <div id='tasklist' className='min-h-64 sm:h-80 md:h-96 overflow-x-auto md:overflow-x-hidden overflow-y-hidden flex flex-wrap md:flex-nowrap items-start md:items-center justify-start gap-3 md:gap-5 w-full py-4 md:py-5 mt-6 md:mt-10 rounded-xl'>

      {data.tasks.map((elem , idx) =>{
        if(elem.active){
          return <AcceptTask key={idx} data={elem}/>
        }
        if(elem.newTask){
          return <NewTask key={idx} data={elem}/>
        }
        if(elem.completed){
          return <CompleteTask key={idx} data={elem}/>
        }
        if(elem.failed){
          return <FailedTask key={idx} data={elem}  />
        }

      })}
      
       {/* <AcceptTask/>
       <NewTask/>
       <CompleteTask/>
       <FailedTask/> */}


       {/* <div className=' flex-shrink-0 h-full w-[300px] p-5 bg-yellow-400 rounded-xl'>
        <div className='flex justify-between items-center mb-5'>
          <h3 className='bg-red-400 px-4 py-2 text-sm rounded-md'>High</h3>
          <h4 className='text-sm'>20 Feb 2025</h4>
        </div>
        <h2 className='mt-5 text-2xl font-semibold'>Make a youtube video</h2>
        <p className='text-sm mt-2'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Labore nemo pariatur quibusdam debitis error illum fuga! Voluptas a, fugit corporis dolore distinctio nesciunt magnam, suscipit facere quaerat debitis nihil rerum!</p>
       </div>   */}
       {/* <div className=' flex-shrink-0 h-full w-[300px] p-5 bg-blue-400 rounded-xl'>
        <div className='flex justify-between items-center mb-5'>
          <h3 className='bg-red-400 px-4 py-2 text-sm rounded-md'>High</h3>
          <h4 className='text-sm'>20 Feb 2025</h4>
        </div>
        <h2 className='mt-5 text-2xl font-semibold'>Make a youtube video</h2>
        <p className='text-sm mt-2'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Labore nemo pariatur quibusdam debitis error illum fuga! Voluptas a, fugit corporis dolore distinctio nesciunt magnam, suscipit facere quaerat debitis nihil rerum!</p>
       </div> */}

       {/* <div className=' flex-shrink-0 h-full w-[300px] p-5 bg-green-400 rounded-xl'>
        <div className='flex justify-between items-center mb-5'>
          <h3 className='bg-red-400 px-4 py-2 text-sm rounded-md'>High</h3>
          <h4 className='text-sm'>20 Feb 2025</h4>
        </div>
        <h2 className='mt-5 text-2xl font-semibold'>Make a youtube video</h2>
        <p className='text-sm mt-2'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Labore nemo pariatur quibusdam debitis error illum fuga! Voluptas a, fugit corporis dolore distinctio nesciunt magnam, suscipit facere quaerat debitis nihil rerum!</p>
       </div> */}

       {/* <div className=' flex-shrink-0 h-full w-[300px] p-5 bg-red-400 rounded-xl'>
        <div className='flex justify-between items-center mb-5'>
          <h3 className='bg-red-400 px-4 py-2 text-sm rounded-md'>High</h3>
          <h4 className='text-sm'>20 Feb 2025</h4>
        </div>
        <h2 className='mt-5 text-2xl font-semibold'>Make a youtube video</h2>
        <p className='text-sm mt-2'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Labore nemo pariatur quibusdam debitis error illum fuga! Voluptas a, fugit corporis dolore distinctio nesciunt magnam, suscipit facere quaerat debitis nihil rerum!</p>
       </div>

       <div className=' flex-shrink-0 h-full w-[300px] p-5 bg-yellow-400 rounded-xl'>
        <div className='flex justify-between items-center mb-5'>
          <h3 className='bg-red-400 px-4 py-2 text-sm rounded-md'>High</h3>
          <h4 className='text-sm'>20 Feb 2025</h4>
        </div>
        <h2 className='mt-5 text-2xl font-semibold'>Make a youtube video</h2>
        <p className='text-sm mt-2'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Labore nemo pariatur quibusdam debitis error illum fuga! Voluptas a, fugit corporis dolore distinctio nesciunt magnam, suscipit facere quaerat debitis nihil rerum!</p>
       </div> */}
       
    </div>
  )
} 

export default TaskList