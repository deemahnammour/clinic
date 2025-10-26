import React from 'react'
import hero from "../assets/hero.jpeg"



const Hero = () => {
    const stats = [
        { value: "2.500+", label: "Happy Clients" },
        { value: "15+", label: 'Specialists' },
        { value: "50+", label: 'Treatments' },
        { value: "10+", label: 'Years' }
    ]
    return (
        <section id='home' className='relative overflow-hidden bg-gradient-to-r from-pink-100 to-purple-100 '>
            <article className='max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20 flex flex-col lg:flex-row items-center gap-10 lg:gap-20'>
                <div className='md:w-1/2 mb-10 md:mb-0'>
                    <hgroup  data-aos='fade-up' data-aos-delay='500'>
                        <h1 className='text-4xl md:text-5xl lg:6xl font-bold text-gray-800 mb-4'>
                            Enhance Your Natural <mark className='text-pink-600 bg-transparent'> Beauty </mark>
                        </h1>
                        <p className='text-lg text-gray-600 mb-8 max-w-lg'>
                            Lorem ipsum dolor sit amet consectetur adipisicing elit.
                            Dicta harum molestias vitae molestiae repudiandae perspiciatis dolorum
                            pariatur praesentium iusto ea cumque, laudantium consectetur voluptas
                            deleniti a at aliquam. Culpa, a?
                        </p>
                    </hgroup>
                    <nav data-aos='fade-up' data-aos-delay='600' className='flex flex-col sm:flex-row gap-4 mb-8'>
                        <a href='#appointment'
                            className='bg-pink-600 hover:bg-pink-700 text-white px-8 py-3 rounded-full text-center
                         transition shadow-lg'
                            aria-label='Book a Consulation'> 
                            Book a Consulation </a>
                        <a href='#services'
                            className='border border-pink-600 text-pink-600 px-8 py-3 hover:bg-white
                          rounded-full text-center transition'
                            aria-label='Explore Our Services'>Explore Our Services</a>
                    </nav>
                    <aside data-aos='fade-up' data-aos-delay='800' className='py-4'>
                        <ul className='flex flex-wrap justify-center gap-4 md:gap-8 text-center'>
                            {stats.map((stat, index) => (
                                <li key={index} className='px-2'>
                                    <strong className='text-pink-600 text-2xl font-bold '>{stat.value}</strong>
                                    <small className='text-gray-600 text-sm block '> {stat.label} </small>
                                </li>

                            ))}
                        </ul>
                    </aside>
                </div>
                <figure data-aos='fade-left' data-aos-delay='700' className='md:w-1/2 flex justify-center '>
                    <div className='relative w-full max-w-md '>
                        <span className='bg-pink-500 rounded-full w-80 h-80 absolute -top-10 -left-10 opacity-20'
                            aria-hidden='true'></span>
                        <span className='bg-purple-400 rounded-full w-64 h-64 absolute -bottom-10 -right-10 opacity-20'
                            aria-hidden='true'></span>
                            <img src={hero} alt='cosmetic treatment'
                            className='relative rounded-full z-10 w-full max-w-xs md:max-w-sm object-cover shadow-2xl'
                            width='400' height='400' loading='eager'
                              />
                    </div>
                </figure>

            </article>

        </section>

    )
}

export default Hero
