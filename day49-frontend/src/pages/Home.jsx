import React from 'react'
import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  }
  return (
    <div>

    <nav className='flex justify-between p-4 bg-slate-800 text-white'>
      <h1 className='font-bold'>Dashboard</h1>

      <button onClick={handleLogout} className='bg-red-200 px-4 py-1 rounded text-black font-semibold cursor-pointer'>Logout</button>
    </nav>
    <div className='flex justify-center items-center h-[400px]'>
      <h1 className='text-3xl font-bold'>Welcome, You're logged in</h1>
    </div>
    </div>
  )
}

export default Home