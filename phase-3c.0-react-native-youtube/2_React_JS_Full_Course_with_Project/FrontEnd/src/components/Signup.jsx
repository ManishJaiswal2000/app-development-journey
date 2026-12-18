import React from 'react'
import { Link } from 'react-router-dom'

function Signup() {
  return (
    <div className='flex items-center justify-center h-screen bg-slate-100'>
      <div className='bg-white w-80 p-6 rounded-xl shadow-lg'>
        <h2 className='text-2xl font-bold text-center mb-5'>SignUp</h2>
        <input type="text" placeholder='User Name' className='w-full border p-2 rounded mb-4'/>
        <input type="text" placeholder='Email' className='w-full border p-2 rounded mb-4'/>
        <input type="password" placeholder='Password' className='w-full border p-2 rounded mb-4'/>
        <button className='bg-blue-600 text-white rounded-md px-4 w-full py-2 hover:bg-blue-900 transition duration-300'>SignUp</button>
        <p className='mt-3 text-center'>Already Account?{" "} <Link className='text-blue-600 hover:underline' to="/login">Login</Link></p>
      </div> 
    </div> 
  )
}

export default Signup