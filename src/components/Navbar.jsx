import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <>
        <div className='bg-red-100 h-20 flex items-center justify-between px-30'>
            
            <Link to={'/'}><h1 className='font-bold text-2xl text-red-700'>Quiz Time</h1></Link>
            <Link className='font-semibold bg-red-200 px-4 py-2 text-amber-950 rounded-full' to={'/questionslide'}>Start Quiz</Link>

        </div>
    </>
  )
}

export default Navbar