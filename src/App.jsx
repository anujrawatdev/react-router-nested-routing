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

function App(){


  return (
    <>
      < Navbar />
      <Routes>
        <Route path='/'  element={<Home/>} />
        <Route path='/About'  element={<About/>} />
        <Route path='/Product' element={<Product/>} >

        <Route path='Men' element={<Men/>}/>
        <Route path='Women' element={<Women/>}/>

        </Route>

        <Route path='*' element={<Notfound/>}/>
      </Routes>
      < Footer />
    </>
  )
}

export default App
