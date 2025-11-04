import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
    return (
        <div className='flex justify-between items-center bg-cyan-900 px-20 py-5 text-white '>
            <h3 className='text-white text-2xl font-semibold'>Router</h3>
            <div className='flex gap-15 items-center text-white text-xl '>
                <Link to='/'>Home</Link>
                <Link to='/about'> About</Link>
                <Link to='/contact'>Contact</Link>
                <Link to='/product'>Product</Link>
                <Link to='/courses'>Courses</Link>
            </div>
        </div>
    )
}

export default Navbar
