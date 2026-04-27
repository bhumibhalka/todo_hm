import React from 'react'
import {useNavigate} from 'react-router-dom'

const NotFoundPage = () => {

  const naviagte = useNavigate()

  return (
    <div className='flex items-center justify-center h-screen'>
      <div className='text-center'>
        <h3 className='text-2xl font-semibold'>Page Not Found!!!</h3>
        <button
        className='bg-blue-500 w-full mt-3 rounded-lg py-2 text-white text-lg font-semibold hover:bg-blue-600 hover:cursor-pointer hover:scale-105'
         onClick={()=> naviagte(-1)}>Back</button>
      </div>
    </div>
  )
}

export default NotFoundPage