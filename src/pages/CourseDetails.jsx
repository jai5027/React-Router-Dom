import React from 'react'
import { useParams } from 'react-router-dom'

function CourseDetails() {

    let params = useParams()


    return (
        <div className='flex justify-center items-center h-[80%]'>
            <h1 className='text-7xl font-bold'>{params.CourseId} CourseDetails</h1>
        </div>
    )
}

export default CourseDetails
