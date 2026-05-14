import React from 'react'
import Men from './Men'
import women from './Women'
import { Link, Outlet } from 'react-router-dom'

const Product = () => {
  return (
    <div  >
      <div className='flex justify-center gap-4 text-xl font-semibold'>
        <Link to='Men'>Men</Link>
        <Link to='Women'>Women</Link>
      </div>
      <Outlet />
    </div>

  )
}

export default Product
