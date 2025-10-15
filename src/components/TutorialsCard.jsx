import React from 'react'
import Stars from './Stars'
import { IoEye } from 'react-icons/io5'
import PlayIcon from './PlayIcon'

const TutorialsCard = (props) => {
    const { img, star, ratings, reviews, views, text } = props
    return (
        <div className='shadow-xl mb-10 border-[#F3F4F5] border-[1px] rounded-lg overflow-hidden'>
            <div className='relative min-h-[220px]'>
                <img src={img} alt="tutorials" className='w-full h-full object-cover' />
                <PlayIcon />
            </div>
            <div className='bg-white p-4 px-6 pb-6'>
                <div className='flex items-center gap-4'>
                    <Stars rating={star} starColor={'text-[#FFCE1F]'} />
                    <span className='font-light text-[#0F2137] text-sm'>
                        {ratings} ({reviews} reviews)
                    </span>
                </div>
                <div className='4'>
                    <h4 className='mb-5 font-bold text-xl leading-[30px]'>{text}</h4>
                    <p className='flex items-center gap-2 text-[#343D48]/50 text-sm leading-[26px]'>
                        <span>
                            <IoEye />
                        </span>
                        {views} students watched
                    </p>
                </div>

            </div>
        </div>
    )
}

export default TutorialsCard