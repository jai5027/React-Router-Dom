import React from 'react'
import { useNavigate } from 'react-router-dom'

function Nav2() {

    const navigate = useNavigate()

    return (
        <div className='flex gap-5 pl-5 pt-5'>

            <button onClick={() => {
                navigate('/')
            }} className='bg-cyan-600 px-3 py-2 rounded text-xl 
           '>Go to Home </button>

            <button onClick={() => {
                navigate(-1)
            }} className='bg-cyan-600 px-3 py-2 rounded text-xl 
            '>Prev</button>

            <button onClick={() => {
                navigate(+1)
            }} className='bg-cyan-600 px-3 py-2 rounded text-xl 
            '>Next</button>

        </div>
    )
}

export default Nav2
