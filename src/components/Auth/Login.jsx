import React from 'react'
import { useState } from 'react'

const Login = ({handleLogin}) => {

  
  

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");


  const SubmitHandler = (e) => {
    e.preventDefault();
    handleLogin(email , password);
    
    setEmail("");
    setPassword("");
  }




  return (
    <>
    <div className="flex h-screen w-screen items-center justify-center bg-black">
      <div className="border-2 border-emerald-600 py-25 px-20 rounded-3xl">
        <form onSubmit={(e)=> {
          SubmitHandler(e);
        }}
        className='flex flex-col items-center justify-center'>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="text-white outline-none bg-transparent border-2 border-emerald-600 py-3 px-5 rounded-full placeholder-white mb-4"
            type="email"
            placeholder="Enter Your Email"
          />
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="text-white outline-none bg-transparent border-2 border-emerald-600 py-3 px-5 rounded-full placeholder-white"
            type="password"
            placeholder="Enter Your Password"
          />
          <button className="mt-5 text-white border-none outline-none bg-emerald-600 py-3 px-5 rounded-full">Login</button>
        </form>
      </div>

        
    </div>

    
    
    </>
  )
}

export default Login