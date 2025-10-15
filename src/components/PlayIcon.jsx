import React from 'react'
import { FaPlay } from 'react-icons/fa'

const PlayIcon = ({ playVideo }) => {
    return (
        <button onClick={playVideo} className='top-[41%] left-[40%] z-30 absolute bg-gray-300/30 shadow p-6 rounded-full text-white text-2xl transition-all hover:cursor-pointer'>
            <FaPlay />
        </button>
    )
}

export default PlayIcon