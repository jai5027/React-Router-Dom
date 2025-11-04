import React from 'react'
import { Link, Outlet } from 'react-router-dom'

function Product() {
    return (

        <div className='flex justify-center items-center h-[80%]'>
            <div className='flex absolute top-20 gap-20'>
                <Link className='text-4xl font-bold' to='/product/MensCollection'>MensCollection</Link>
                <Link className='text-4xl font-bold' to='/product/WomenCollection'>WomenCollection</Link>
                <Link className='text-4xl font-bold' to='/product/KidsCollection'>KidsCollection</Link>
            </div>
            <h1 className='text-7xl font-bold'>Product</h1>

            <Outlet />
        </div>
    )
}
export default Product
