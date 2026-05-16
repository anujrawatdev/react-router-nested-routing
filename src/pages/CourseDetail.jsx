import React from 'react'
import { useParams } from 'react-router-dom'

const CourseDetail = () => {

    const param = useParams()

  return (

    <div className='capitalize absolute top-1/2 left-1/3  items-center text-6xl font-semibold underline' >
     <h2 >{param.id} CourseDetail Page</h2>
    </div>
  )
}

export default CourseDetail
