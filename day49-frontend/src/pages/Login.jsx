import React, { useState } from 'react'
import {useNavigate} from "react-router-dom";
import { Link } from 'react-router-dom';
import axios from "axios";
import { baseUrl } from '../api';

function Login() {

  const[form, setForm] = useState({
    email: "",
    password: "",
  });
  const[error, setError] = useState("");

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({...form, [e.target.name]: e.target.value});
  }

  // login api call
  const handleSubmit = async (e) => {
    e.preventDefault();
    try{
      // http://localhost:8080/auth/login
      const res = await axios.post(`${baseUrl}/auth/login`, form);
      localStorage.setItem("token", res.data.token);
      navigate("/home");
    }catch(err){
      setError("Invalid credentials");
    }
  }

  return (
    <div className='p-6 max-w-sm mx-auto'>
      <h2 className='text-xl font-bold mb-4'>Login form</h2>

      <form onSubmit={handleSubmit} className='space-y-4'>
        <input name='email' onChange={handleChange} className='border px-3 w-full' type="email" />
        <input name='password' onChange={handleChange} className='border px-3 w-full' type="password" /><br />
        {error && <p className='text-red-500 text-sm font-semibold'>{error}</p>}
        <button type='submit' className='bg-blue-500 text-white px-3 mb-4 py-1 rounded'>Login</button>
      </form>
      <p className='text-sm font-semibold'>Don't have an account ? <Link className='text-blue-500 font-bold' to="/register">Signup</Link></p>
    </div>
  )
}

export default Login