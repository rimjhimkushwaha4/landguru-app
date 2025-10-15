import React from 'react'

const SectionHeading = ({ topHeading, bottomHeading }) => {
    return (
        <div className='mb-8 md:mb-14 text-center'>
            <h5 className='font-bold text-[#EF9E48] text-sm uppercase leading-[20px]'>{topHeading}</h5>
            <h3 className='font-bold text-3xl md:text-4xl md:leading-[55px] tracking-tight'>{bottomHeading}</h3>
        </div>
    )
}

export default SectionHeading