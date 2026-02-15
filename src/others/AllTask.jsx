import React from 'react'
import { AuthContext  } from '../context/AuthProvider'
import { useContext } from 'react'

const AllTask = ({elem}) => {

  const AuthData = useContext(AuthContext)
  return (
   

    <div className='bg-[#1c1c1c] py-2 rounded mt-4 md:mt-6 min-h-64 md:h-96'>
      <div className='bg-emerald-700 mb-2 text-black px-3 md:px-4 py-2 flex justify-between rounded text-xs sm:text-sm'>
        <h5 className='w-1/5 flex-shrink-0'>Name</h5>
        <h2 className='w-1/5 flex-shrink-0 hidden sm:block'>Tasks</h2>
        <h5 className='w-1/5 flex-shrink-0'>Active</h5>
        <h5 className='w-1/5 flex-shrink-0 hidden md:block'>Completed</h5>
        <h5 className='w-1/5 flex-shrink-0'>Failed</h5>
      </div>
      <div id='AllTask' className='overflow-x-auto md:overflow-x-hidden h-[calc(100%-3rem)]'>
      {AuthData.employees.map(function(elem, idx){
        return <div key={idx} className='bg-emerald-300 mb-2 text-black px-3 md:px-4 py-2 flex justify-between rounded text-xs sm:text-sm whitespace-nowrap md:whitespace-normal'>
        <h2 className='w-1/5 flex-shrink-0'>{elem.firstName}</h2>
        <h5 className='w-1/5 flex-shrink-0 hidden sm:block'>{elem.taskCount.newTask}</h5>
        <h5 className='w-1/5 flex-shrink-0'>{elem.taskCount.active}</h5>
        <h5 className='w-1/5 flex-shrink-0 hidden md:block'>{elem.taskCount.completed}</h5>
        <h5 className='w-1/5 flex-shrink-0'>{elem.taskCount.failed}</h5>
        </div>
      
      
      }) }
      </div>

      
    </div>
  )
}

export default AllTask