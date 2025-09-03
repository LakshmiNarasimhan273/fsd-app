import axios from 'axios';
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { baseUrl } from '../api';

function Signup() {
  const[form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    role: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({...form, [e.target.name]: e.target.value});
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post(`${baseUrl}/auth/register`, form);
    navigate("/");
  }

  return (
    <div className='p-6 max-w-sm mx-auto'>
        <h2 className='text-xl font-bold mb-4'>Signup form</h2>

        <form onSubmit={handleSubmit} className='space-y-4'>
          <input name='username' type="text" onChange={handleChange} className='border px-3 w-full' />
          <input name='email' type="email" onChange={handleChange} className='border px-3 w-full' />
          <input name='password' type="password" onChange={handleChange} className='border px-3 w-full' />
          <select name="role" onChange={handleChange} className='border px-3 w-full'>
            <option value="">-- Select your role --</option>
            <option value="buyer">Buyer</option>
            <option value="seller">Seller</option>
          </select> <br />

          <button type='submit' className='bg-blue-500 text-white rounded px-3 py-1 mb-4'>Signup</button>
        </form>
        <p className='text-sm font-semibold'>Already have an account <Link className='text-blue-500 font-bold' to="/">Login</Link></p>
      </div>
  )
}

export default Signup