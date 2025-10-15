import React, { useEffect, useState } from 'react'
import { RxHamburgerMenu } from "react-icons/rx";


const Header = () => {
    const headerData = [
        {
            id: 1,
            linkName: 'Home',
            path: '/'
        },
        {
            id: 2,
            linkName: 'Adversite',
            path: '/'
        },
        {
            id: 3,
            linkName: 'Supports',
            path: '/'
        },
        {
            id: 4,
            linkName: 'Contact',
            path: '/'
        }
    ]
    const [isSticky, setIsSticky] = useState(false)
    useEffect(() => {
        const handleSticky = () => {
            window.scrollY > 80 ? setIsSticky(true) : setIsSticky(false)
        }
        window.addEventListener('scroll', handleSticky)
        return () => {
            window.removeEventListener('scroll', handleSticky)
        }
    }, [])
    return (
        <header className={`${isSticky ? 'bg-white shadow' : ''} top-0 left-0 z-50 fixed py-4 w-full transition-all`}>
            <div className='container'>
                <div className='flex justify-between items-center'>
                    <div className='flex justify-items-start items-center gap-2.5'>
                        <img src="/image/logo.png" alt="logo-image" className='w-auto max-w-8 h-5' />
                        <h4 className='font-bold text-[#02073E] text-xl'>Landguru</h4>
                    </div>
                    <nav className='hidden md:flex items-center gap-8 max-w-[500px]'>
                        {
                            headerData.map((item) => {
                                return <a href={item.path} key={item.id} className='opacity-[0.7] hover:opacity-100 font-medium text-[#02073E] transition-all'>{item.linkName}</a>
                            })}
                    </nav>

                    <button className='bg-[#fcf2e8] px-2 md:px-4 py-1 md:py-2 rounded-md font-bold text-[#EF9E48] text-sm md:text-base leading-6 transition-all'>Try For Free</button>
                    <button className='md:hidden cursor-pointer'><RxHamburgerMenu />


                    </button>
                </div>

            </div>
        </header>
    )
}

export default Header