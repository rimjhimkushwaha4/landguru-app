import React from 'react'
import footerData from '../data/footerData'

const Footer = () => {
    return (
        <footer className='py-10 md:py-[80px]'>
            <div className="mx-auto max-md:ps-6 w-full md:max-w-[900px] max-md:container">
                <div className="gap-4 grid grid-cols-2 md:grid-cols-4">
                    {footerData.map((section) => {
                        return (
                            <div className=''>
                                <h6 className='mb-7 font-medium text-lg'>
                                    {section.title}
                                </h6>
                                <ul className='flex flex-col gap-4'>
                                    {section.links.map((item) => {
                                        return (
                                            <li className='font-light text-sm'>
                                                <a href="/">{item.name}</a>
                                            </li>
                                        )
                                    })}

                                </ul>
                            </div>
                        )
                    })}


                </div>
            </div>
        </footer>
    )
}

export default Footer