import React from 'react'
import { Link } from 'react-router-dom'
import Questionslide from './Questionslide'

const Homepage = () => {
    return (
        <>
            <div className=' min-h-[90vh] bg-red-100'>
                <div className='p-30'>
                <div className='flex flex-col justify-center items-center gap-20 border-3 border-red-400 bg-red-200  rounded-md w-[80vh]  h-[40vh] p-10 mx-80'>
                    <span className='text-3xl font-semibold text-red-600'>Quiz Time</span>
                    <Link to={'/questionslide'} className='text-2xl font-semibold bg-green-300 p-3 rounded-lg text-red-800'>Start Now</Link>
                </div>
                </div>
            </div>
        </>
    )
}

export default Homepage