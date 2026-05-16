import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Product from './pages/Product'
import { Routes ,Route } from 'react-router-dom'
import Notfound from './pages/Notfound'
import Men from './pages/Men'
import Women from './pages/Women'
import Courses from './pages/Courses'
import CourseDetail from './pages/CourseDetail'
import Navbar2 from './components/Navbar2'

function App(){


  return (
    <>
      < Navbar />
      <Navbar2/>
      <Routes>
        <Route path='/'  element={<Home/>} />
        <Route path='/About'  element={<About/>} />
        <Route path='/Product' element={<Product/>} >

        <Route path='Men' element={<Men/>}/>
        <Route path='Women' element={<Women/>}/>

        </Route>
         <Route path='/Courses' element={<Courses/>} />
         <Route path='/Courses/:id' element={<CourseDetail/>} />
        <Route path='*' element={<Notfound/>}/>
      </Routes>
      < Footer />
    </>
  )
}

export default App
