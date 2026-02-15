import React from 'react'

const NewTask = ({data}) => {
  return (
    <div>
       <div className=' flex-shrink-0 h-full w-[300px] p-5 bg-blue-400 rounded-xl'>
        <div className='flex justify-between items-center mb-5'>
          <h3 className='bg-red-400 px-4 py-2 text-sm rounded-md'>{data.category}</h3>
          <h4 className='text-sm'>{data.date}</h4>
        </div>
        <h2 className='mt-5 text-2xl font-semibold'>{data.title}</h2>
        <p className='text-sm mt-2'>{data.description}</p>
        <div className='mt-4'>
          <button>Accept Task</button>
        </div>
       </div>
    </div>
  )
}

export default NewTask