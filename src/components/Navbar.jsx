import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='  flex justify-between  py-4 px-3 text-white bg-blue-400'>
      <h3 className='font-bold text-2xl' >FundedHouse</h3>
      <div className='flex gap-4 text-xl' >
        <Link to='/' >Home</Link>
         <Link to='/Product' >Product</Link>
         <Link to='/About' >About</Link>
         <Link to='/Courses' >Courses</Link>
      </div>
    </div>
  )
}

export default Navbar
