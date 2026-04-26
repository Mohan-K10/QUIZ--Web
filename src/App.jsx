import { useState } from 'react'
import './App.css'
import Homepage from './components/Homepage'
import Navbar from './components/Navbar'
import { Routes ,Route } from 'react-router-dom'
import Questionslide from './components/Questionslide'
import Results from './components/Results'

function App() {

  return (
    <>
        <Navbar />
        <Routes>
          <Route path='/' element={<Homepage/>}/>
          <Route path='/questionslide' element={<Questionslide/>}/>
          <Route path='/results' element={<Results/>} />
        </Routes>
       
    </>
  )
}

export default App
