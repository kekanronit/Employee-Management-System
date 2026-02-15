import React from 'react'

const NewTask = ({data}) => {
  return (
    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mt-6 md:mt-10 gap-3 md:gap-5'>
      <div className='bg-red-400 px-4 md:px-6 py-5 rounded-xl'>
        <h2 className='text-2xl md:text-3xl font-semibold'>{data?.taskCount?.newTask || 0}</h2>
        <h3 className='text-base md:text-xl font-medium'>New Task</h3>
      </div>
      <div className='bg-blue-400 px-4 md:px-6 py-5 rounded-xl'>
        <h2 className='text-2xl md:text-3xl font-semibold'>{data?.taskCount?.completed || 0}</h2>
        <h3 className='text-base md:text-xl font-medium'>Completed</h3>
      </div>
      <div className='bg-green-400 px-4 md:px-6 py-5 rounded-xl'>
        <h2 className='text-2xl md:text-3xl font-semibold'>{data?.taskCount?.active || 0}</h2>
        <h3 className='text-base md:text-xl font-medium'>Accepted Task</h3>
      </div>
      <div className='bg-yellow-400 px-4 md:px-6 py-5 rounded-xl'>
        <h2 className='text-2xl md:text-3xl font-semibold'>{data?.taskCount?.failed || 0}</h2>
        <h3 className='text-base md:text-xl font-medium'>Failed Task</h3>
      </div>

    </div>
  )
}

export default NewTask