import React from 'react'
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom';
import { login } from '../../store/slices/auth.slice';

const Login = () => {

  const dispatch = useDispatch();
  const {loading, user} = useSelector(state => state.auth)

  const [ formData, setFormData ] = useState({
    email: '',
    password: '',
  })

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(login(formData))
  }

  return (
    <div className='bg-black/50 h-screen flex items-center justify-center'>
      
      <div className='bg-black/80 text-white px-6 pt-6 rounded-lg w-full max-w-md  space-y-6 pb-10'>
        {/* Header */}
        <div className='text-center space-y-1 mb-4'>
          <h1 className='text-2xl font-semibold'>Login</h1>
          <p className='text-xs text-slate-500'> Login in to continue</p>
        </div>

        <hr  />

      {/* form */}
      <form className='space-y-4'
      onSubmit={handleSubmit}
      >
        
          <div className='space-y-1'>
            <label className='label block'>Email <sup>*</sup></label>
            <input 
            type="email"
            className='input-black'
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            placeholder='mikey@gmail.com'
            required
            />
          </div>

          <div className='space-y-1'>
            <label className='label block'>Password <sup>*</sup></label>
            <input 
            type="password"
            className='input-black'
            value={formData.password}
            onChange={(e) => setFormData({...formData, password: e.target.value})}
            placeholder='...'
            required
            />
          </div>

          {/* action */}
          <div className='space-y-1'>

          {/* btn */}
          <div className='mt-8'>
            <button
            type='submit'
            className='btn'
            disabled={loading}
            >
              {loading ? "Logging in...": "Login"}
            </button>
          </div>

          {/* checkbox */}
          <div className='flex items-center gap-1'>
            <input
             type="checkbox"
             required
             />
             <span className='text-xs text-slate-500'>By logging in you agree to all <strong>Terms & Conditions</strong> and <strong>Privacy Policy</strong></span>
          </div>
          
          </div>

      </form>

      <div className='text-sm space-x-1'>
        <span>Create an account?</span>
        <Link
         to={'/register'}
         className='text-blue-500 underline'
         >
        Click here
        </Link>
      </div>

      </div>

    </div>
  )
}

export default Login