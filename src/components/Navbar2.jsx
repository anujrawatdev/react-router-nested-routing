import React from 'react'
import { useNavigate } from 'react-router-dom'

const Navbar2 = () => {

     const navigate = useNavigate()

  return (
    <div>
      <button onClick={()=>{
        navigate('/')
      }} 
      className='bg-orange-400 rounded py-2 px-3 m-2' >Return to Home page </button>

      <button onClick={()=>{
        navigate(-1)
      }} 
      className='bg-orange-400 rounded py-2 px-3 m-2'
      >
        Back
      </button>
    </div>
  )
}

export default Navbar2
