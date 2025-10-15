import React from 'react'
import { FaStar } from "react-icons/fa";


const Stars = ({ rating, starColor }) => {
    return (
        <span className='flex items-center gap-2'>
            {
                [...Array(rating)].map((_, i) => <FaStar key={i} className={`${starColor ? starColor : ''} last:text-gray-300`} />)
            }
        </span>
    )
}

export default Stars