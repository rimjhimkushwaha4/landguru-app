import React, { useEffect, useRef, useState } from 'react'
import Stars from '../components/Stars'
import { IoEye, IoSearch } from "react-icons/io5";
import PlayIcon from '../components/PlayIcon';
import SectionHeading from '../components/SectionHeading';
import Slider from '../components/Slider';
import tutorialsData from '../data/tutorialsData'
import { BsArrowDown, BsCheckCircleFill } from 'react-icons/bs';
import statsData from '../data/statsData';
import courseData from '../data/courseData';
import { FaPlay } from 'react-icons/fa';
import worksData from '../data/worksData';
import priceData from '../data/priceData';
import Accordians from '../components/Accordians';


const Home = () => {
    const [isVideoPlay, setIsVideoPlay] = useState(false)
    const videoRef = useRef()
    const playVideo = () => {
        setIsVideoPlay(prev => !prev)
    }
    useEffect(() => {
        isVideoPlay ? videoRef.current.play() : videoRef.current.pause()
    }, [isVideoPlay])
    const scrollDown = () => {
        window.scrollBy({
            top: 600,
            behavior: 'smooth'
        })
    }
    return (
        <main>
            <section className='before:top-0 before:bottom-0 before:left-0 before:z-0 before:absolute relative before:bg-[linear-gradient(106.43deg,_#E0F5FA_-1.4%,_#FFFDE6_100.87%)] !pt-32 before:rounded-br-3xl md:before:w-[80%] before:w-full before:content-[""]'>
                <div className="relative container">
                    <div>

                        <div className='grid grid-cols-1 md:grid-cols-2'>
                            <div className="left max-md:mb-12 max-w-[690px]">
                                <div className="flex items-center gap-3">
                                    <div className="star">
                                        <Stars rating={5} />
                                    </div>
                                    <span className='font-light text-[#02073E] text-sm'>
                                        Trused by over 4,332 students
                                    </span>
                                </div>
                                <h1
                                    class="after:block md:after:right-12 after:right-24 after:-bottom-2 after:absolute relative after:bg-[url('/image/Frame.png')] after:bg-cover after:bg-no-repeat mt-2.5 mb-7 after:w-1/2 after:h-4 font-bold md:text-[85px] text-4xl after:content-[''] leading-[45px] md:leading-[100px]">
                                    Learn Design with Nia Matos
                                </h1>

                                <p className='mb-10 max-w-[600px] font-[400] md:text-lg leading-[24px] md:leading-[36px]'>Get your blood tests delivered at let home collect sample from the victory of the managments that supplies best
                                    design system guidelines ever.</p>
                                <form>
                                    <div className='flex items-center bg-white mb-7 px-4 rounded-lg max-w-[520px]'>
                                        <input type="text" placeholder='Search Course Name' className='flex-1 py-4 pl-6 rounded-lg' />
                                        <span><IoSearch /></span>
                                    </div>
                                </form>
                                <figure>
                                    <img src="/image/sponsord.png" alt="sponsord-img" className='w-auto h-full max-h-12' />
                                </figure>

                            </div>
                            <div className="right">
                                <div className="before:top-8 after:-top-8 before:-right-8 after:-right-20 z-10 before:-z-[1] after:-z-[1] before:absolute after:absolute relative after:bg-[url('/image/pattern.png')] mx-auto before:border-[#FFDC6B] before:border-2 rounded-lg w-[60%] md:w-[400px] before:w-full after:w-1/2 md:h-[550px] before:h-full after:h-1/2 before:content-[''] after:content-[''] md">
                                    <PlayIcon playVideo={playVideo} />
                                    <video ref={videoRef} className='w-full h-full object-cover'>
                                        <source src='/image/preview.mp4' type='video/mp4' />
                                    </video>
                                    {/* <img src="/image/hero-image.png" alt="" /> */}
                                </div>

                            </div>

                        </div>
                    </div>
                </div>
            </section>
            <section>
                <div className="container">
                    <SectionHeading topHeading={'Quality features'} bottomHeading={'Tutorials that people love most'} />
                    <Slider slidesData={tutorialsData} slidesPerView={3} spaceBetween={20} />
                </div>
            </section>
            <section>
                <div className="container">
                    <div className="gap-4 grid md:grid-cols-2">
                        <div className="left flex flex-wrap gap-4">
                            {statsData.map((item) => {
                                return (
                                    <div key={item.id} className='bg-white shadow-2xl p-3 md:p-6 rounded-lg w-[45%] md:w-[230px] h-[150px] md:h-[240px]'>
                                        <div className='flex flex-col justify-center items-center w-full h-full text-center'>
                                            <h4 className='md:text-[65px] text-2xl'>{item.value}</h4>
                                            <p className='font-light text-lg'>{item.text}</p>
                                        </div>
                                    </div>
                                )

                            })}

                        </div>
                        <div className="right">
                            <h6 className='mb-2.5 font-bold text-[#EF9E48] text-sm uppercase leading-[40px]'>Core features</h6>
                            <h2 className='mb-5 md:mb-8 font-bold md:text-[48px] text-3xl leading-[45px] md:leading-[55px]'>Smart Jackpots <br />
                                that you may love this anytime & anywhere</h2>
                            <p className='mb-10 max-w-[454px] font-light text-lg leading-[42px]'>Get your tests delivered at let home collect sample from the victory of the managments that supplies best design system guidelines ever. Get your tests delivered at let home collect sample.</p>
                            <button class="bg-[#fcf2e8] px-4 py-2 rounded-md font-bold text-[#EF9E48] text-base leading-6 transition-all">Explore details</button>
                        </div>
                    </div>
                    <div className='flex justify-center items-center mt-10' >

                        <button onClick={scrollDown} className='hover:bg-gray-500/20 shadow-2xl p-4 rounded-full text-2xl transition-all cursor-pointer'>
                            <BsArrowDown />
                        </button>
                    </div>
                </div>
            </section>
            <section>
                <div className="container">
                    <SectionHeading topHeading={'Quality features'} bottomHeading={'Popular Designing Course'} />
                    <div>
                        {
                            courseData.map((item) => {
                                return (
                                    <div className='flex md:flex-row flex-col items-center gap-10 mb-5 p-4 md:p-10 border-[#F3F4F5] border-[1px] rounded-lg'>
                                        <div className='max-w-[50px] md:max-w-[90px]'>
                                            <button className='bg-[#fcf2e8] shadow p-6 rounded-full text-[#ef9e48] text-2xl transition-all hover:cursor-pointer'>
                                                <FaPlay />
                                            </button>
                                        </div>
                                        <div className='flex-1'>
                                            <div className='flex md:flex-row flex-col md:items-center gap-2.5'>
                                                <p className='flex items-center gap-4'>
                                                    <Stars rating={item.rateStar} starColor={'text-[#FFCE1F]'} />
                                                    <span className='font-light text-[#0F2137] text-sm'>
                                                        {item.ratings} ({item.reviews} reviews)
                                                    </span>
                                                </p>
                                                <p className='flex items-center gap-2 text-[#343D48]/50 text-sm leading-[26px]'>
                                                    <span>
                                                        <IoEye />
                                                    </span>
                                                    {item.views} students watched
                                                </p>
                                            </div>
                                            <h6 className='max-md:mb-4 font-bold text-2xl leading-[30px]'>{item.text}</h6>
                                            <p className='text-[#5D646D] text-light text-sm leading-[30px] md:leading-[40px]'>{item.subtext}</p>
                                        </div>
                                        <div>
                                            <div className='bg-[#3FDBB1] px-4 py-4 rounded-lg max-w-[205px] font-bold text-white text-sm'>
                                                <span>{item.videoClasses} Video Classes | {item.duration}</span>
                                            </div>
                                        </div>
                                    </div>
                                )
                            })
                        }
                    </div>


                </div>
            </section>
            <section className='bg-[linear-gradient(180deg,_#EBF9FF_0%,_#F6F6FF_100%)]'>
                <div className="container">
                    <SectionHeading topHeading={'Whats the function'} bottomHeading={'Let’s see how it works'} />
                    <div className='relative gap-2 grid md:grid-cols-4 md:ms-10'>
                        <img src="/image/arrow.png" alt="arrow-image" className='hidden md:block left-20 absolute w-[67%]' />
                        {worksData.map((item) => {
                            return (
                                <div className='max-md:p-4' key={item.id}>

                                    <div>
                                        <div className='flex justify-center items-center bg-white shadow-xl mb-6 p-5 rounded-full w-[72px] h-[72px] font-medium text-[30px]'>
                                            {item.step}
                                        </div>
                                    </div>
                                    <div className='max-w-[250px]'>

                                        <h6 className='mb-4 font-medium text-[22px] leading-[150%]'>{item.title}</h6>
                                        <p className='text-light text-sm leading-[26px]'>{item.description}</p>
                                    </div>
                                </div>

                            )
                        })}
                    </div>

                </div>
            </section>
            <section>
                <div className="container">
                    <SectionHeading topHeading={'Pricing Plan'} bottomHeading={'Choose your pricing policy'} />
                    <div className='flex items-center gap-2 bg-[#F7F8FB] mx-auto p-2 rounded-lg w-fit h-[62px] font-medium text-base'>
                        <span className='flex items-center bg-white px-2 rounded-lg h-full'>Monthly Plan</span>
                        <sapn className='flex items-center hover:bg-white px-2 rounded-lg h-full'>Annual Plan</sapn>
                    </div>
                    <div className="gap-10 grid md:grid-cols-2 mx-auto mt-10 md:mt-20 max-w-[990px]">
                        <div className='p-10 pt-5 border-[#F3F4F5] border-[1px] rounded-lg'>
                            <div className='mb-20'>
                                <h6 className='mt-16 font-bold text-[22px]'>Free Plan</h6>
                                <p className='font-light text-base'>For Small teams or office</p>
                            </div>

                            <div>
                                <ul className='mb-20 md:pr-20'>
                                    {
                                        priceData.map((item) => {
                                            return (
                                                <li key={item.id} className='flex items-center gap-4 mb-2'>
                                                    <span className='text-[#3FDBB1] text-xl'><BsCheckCircleFill /> </span>
                                                    <span className='font-light text-base leading-[26px]'>{item.title}</span>
                                                </li>
                                            )
                                        })
                                    }
                                </ul>
                                <div className='text-center'>

                                    <button class="bg-[#fcf2e8] px-4 py-2 rounded-md font-bold text-[#EF9E48] text-base leading-6 transition-all">Start free trail</button>
                                </div>
                            </div>
                        </div>
                        <div className='p-10 pt-5 border-[#3FDBB1] border-[2px] rounded-lg'>
                            <div className='mb-20'>
                                <button class="bg-[#EF9E48] mb-4 px-4 py-2 rounded-md font-bold text-white text-base leading-6 transition-all">Recommended</button>
                                <div className='flex justify-between items-center'>
                                    <div>

                                        <h6 className='font-bold text-[22px]'>Premium</h6>
                                        <p className='font-light text-base'>For startup enterprise</p>
                                    </div>
                                    <div>
                                        <p className='font-light text-base'>Starting from</p>
                                        <span className='font-bold text-[#25CB9E] text-[26px]'>49.99/mo</span>

                                    </div>
                                </div>
                            </div>
                            <div>
                                <ul className='mb-20 md:pr-20'>
                                    {
                                        priceData.map((item) => {
                                            return (
                                                <li key={item.id} className='flex items-center gap-4 mb-2'>
                                                    <span className='text-[#3FDBB1] text-xl'><BsCheckCircleFill /> </span>
                                                    <span className='font-light text-base leading-[26px]'>{item.title}</span>
                                                </li>
                                            )
                                        })
                                    }
                                </ul>
                                <div className='text-center'>

                                    <button class="bg-[#fcf2e8] px-4 py-2 rounded-md font-bold text-[#EF9E48] text-base leading-6 transition-all">Subscribe Now</button>
                                </div>
                            </div>
                        </div>

                    </div>


                </div>
            </section>
            <section className="">
                <div className="container">
                    <div className="flex md:flex-row flex-col items-center gap-8 mb-2">
                        <div className="left_content before:-z-[1] before:absolute relative before:inset-0 before:bg-[url('/image/map.png')] before:bg-cover before:bg-no-repeat before:bg-center before:opacity-40 w-full md:w-[60%] before:content-['']">
                            <div className="mx-auto p-4 max-w-[445px]">

                                <Slider slidesData={tutorialsData} slidesPerView={1} spaceBetween={0} />
                            </div>
                        </div>
                        <div className="right w-full md:max-w-[40%]">
                            <h6 className='mb-2.5 font-bold text-[#EF9E48] text-sm uppercase leading-[40px]'>Free tutorial</h6>
                            <h2 className='mb-5 md:mb-8 font-bold md:text-[48px] text-3xl leading-[45px] md:leading-[55px]'>More than  thousand
                                of free tutorial upload
                                every weekse</h2>
                            <p className='mb-10 max-w-[454px] font-light text-lg leading-[42px]'>Get your tests delivered at let home collect sample from the victory of the managments that supplies best design system guidelines ever. Get your tests delivered at let home collect sample.</p>
                            <button class="bg-[#fcf2e8] px-4 py-2 rounded-md font-bold text-[#EF9E48] text-base leading-6 transition-all">Explore details</button>
                        </div>
                    </div>
                </div>
            </section>
            <section className='faq'>
                <div className="container">
                    <SectionHeading topHeading={'Frequent Question'} bottomHeading={'Do you have any question'} />
                    <Accordians />
                </div>
            </section>
            <section>
                <div className="flex flex-col justify-center items-center container" >
                    <h4 className='mb-8 md:mb-14 font-bold md:text-[50px] text-4xl text-center leading-[65px]'>Ready to learn design <br />
                        with Nia Matos</h4>
                    <div className='mb-10 text-center'>

                        <button class="bg-[#fcf2e8] px-6 py-4 rounded-md font-bold text-[#EF9E48] text-base leading-6 transition-all">Start Learning Today</button>
                    </div>
                </div>
            </section>


        </main >
    )
}

export default Home