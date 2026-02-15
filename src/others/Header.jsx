import React, { useState, useEffect } from 'react'

const Header = ({ data , changeUser}) => {
  const [userName, setUserName] = useState(() => {
    return data && data.firstName ? data.firstName : 'Admin'
  })

  useEffect(() => {
    setUserName(data && data.firstName ? data.firstName : 'Admin')
  }, [data])


  const logOutUser = () => {
    localStorage.removeItem('loggedInUser')
    changeUser(null)
    // reload to reset app state (can replace with context-based logout)
    // window.location.reload()
  }

  return (
    <div className='flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 sm:gap-0 mb-6'>
      <h2 className='text-lg sm:text-2xl font-medium font-semi-bold'>Hello <br />
        <span className='text-xl sm:text-3xl font-semibold'>{userName} </span>
      </h2>
      <button onClick={logOutUser} className='bg-red-600 text-sm sm:text-lg font-medium text-white px-3 sm:px-5 py-1 sm:py-2 rounded-md hover:bg-red-700 transition'>Log out</button>
    </div>
  )
}

export default Header