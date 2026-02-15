import React from 'react'

const AcceptTask = ({data}) => {
  //  console.log("Task details:", data);
  
  
  return (
    <div className='w-full sm:w-80 lg:w-72 flex-shrink-0'>
      <div className='h-full w-full p-4 sm:p-5 bg-yellow-400 rounded-xl'>
        <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 sm:mb-5 gap-2'>
          <h3 className='bg-red-400 px-3 sm:px-4 py-1 sm:py-2 text-xs sm:text-sm rounded-md'>{data.category}</h3>
          <h4 className='text-xs sm:text-sm'>{data.date}</h4>
        </div>
        <h2 className='mt-3 sm:mt-5 text-lg sm:text-2xl font-semibold'>{data.title}</h2>
        <p className='text-xs sm:text-sm mt-2 line-clamp-3'>{data.description}</p>
        <div className='flex flex-col sm:flex-row gap-2 sm:gap-1 justify-between mt-4'>
          <button className='bg-green-500 py-1 px-2 text-xs sm:text-sm rounded hover:bg-green-600 transition'>Mark as Completed</button>
          <button className='bg-red-500 py-1 px-2 text-xs sm:text-sm rounded hover:bg-red-600 transition'>Mark as Failed</button>
        </div>
       </div>
    </div>
  )
}

export default AcceptTask