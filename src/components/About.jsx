import React from 'react'
import about from "../assets/about.jpeg"
import { FaAward, FaClinicMedical, FaHeart, FaHome, FaUserMd } from 'react-icons/fa'



const About = () => {

  const apporachItems = [
    {
      icon: <FaHeart className='text-pink-600' aria-hidden="true" />,
      text: "Quae culpa perferendis totam maxime adipisci fuga, iure reprehenderit "
    },
    {
      icon: <FaUserMd className='text-pink-600' aria-hidden="true" />,
      text: "Quae culpa perferendis totam maxime adipisci fuga, iure reprehenderit"
    },
    {
      icon: <FaClinicMedical className='text-pink-600' aria-hidden="true" />,
      text: "Quae culpa perferendis totam maxime adipisci fuga, iure reprehenderit"
    },
  ];


  const stats = [
    {
      icon: <FaAward className='text-pink-600' aria-hidden="true" />,
      value: "10+",
      label: "Years Experience"
    },
    {
      icon: <FaHeart className='text-pink-600' aria-hidden="true" />,
      value: "2.5+",
      label: "Happy Clients"
    },
    {
      icon: <FaUserMd className='text-pink-600' aria-hidden="true" />,
      value: "15+",
      label: "Expert Doctors"
    },
    {
      icon: <FaClinicMedical className='text-pink-600' aria-hidden="true" />,
      value: "10+",
      label: "Treatments"
    }

  ]

  return (
    <section id='about us' className='py-14 overflow-hidden bg-gradient-to-r from-pink-100 to-purple-100'>
      <div className='container mx-auto px-4'>
        <article data-aos='fade-right' data-aos-delay='400' className='flex flex-col lg:flex-row item-center gap-12'>

          <figure className='lg:5/12 relative'>

            <div className='relative z-10 rounded-2xl overflow-hidden shadow-2xl w-full max-w-md mx-auto'>

              <img src={about}
                className='w-full h-auto object-cover aspect-[4/5]' loading='lazy' />

              <div className='absoulot inset-0 bg-gradient-to-t from-black/40 to-transparent'
                aria-hidden="true" >
              </div>
              
            </div>

            <span className='hidden lg:block absolute -bottom-8 -left-8 w-32 h-32 rounded-full bg-pink-500 
            opacity-20 z-0'  aria-hidden="true"></span>

            <span className='hidden lg:block absolute -top-8 -right-8 w-40 h-40 rounded-full bg-pink-500 
            opacity-20 z-0'  aria-hidden="true"></span>

            <aside className='absolute bottom-1 -right-5 bg-white p-3 rounded-xl shadow-lg z-20 '>
              <strong className='text-2xl font-bold text-pink-600'> 10+ </strong>
              <small className='block text-xs text-gray-600 font-medium' >Years Experience</small>
            </aside>

          </figure>

          <div data-aos="fade-up" data-aos-delay="600" className='lg:w-7/12'>
            <header>
              <h2 className='text-gray-800 font-bold text-3xl md:text-4xl mb-6'> About
                <span className='text-pink-600' > Glamour Clinic</span></h2>
              <p className='text-gray-600 text-lg mb-6'>Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                Perferendis iste autem, dolorem praesentium id optio,
                impedit incidunt totam consequatur rerum molestiae vitae,
                quam debitis esse sint iusto nisi possimus quisquam?</p>
            </header>

            <section className='m-8'>

              <h3 className='text-xl font-semibold text-gray-800 mb-4'> Our Approach </h3>

              <ul className='space-y-3'>
                {apporachItems.map((item, index) => (
                  <li key={index} className='flex items-start' >
                    <figure className='bg-pink-100 rounded-full p-1 mr-3'>{item.icon}</figure>
                    <p>{item.text}</p>
                  </li>
                ))}
              </ul>

            </section>

            <section className='grid grid-cols-2 gap-4 mb-8'>
              {stats.map((stat, index) => (
                <article key={index} className='bg-white p-4 rounded-lg flex items-center'>

                  <figure className='mr-3'>{stat.icon}</figure>

                  <div>
                    <strong className=' text-xl font-bold '>{stat.value}</strong>
                    <small className='text-gray-600 text-sm block '> {stat.label} </small>
                  </div>

                </article>
              ))}
            </section>

            <nav>
              <a href='#' className='px-6 py-3 rounded-full bg-pink-600 text-white inline-block hover:bg-pink-700
              shadow-md transition focus:outline-none focus:ring-800 focus:ring-offset-2 '>
                Meet Our Special
              </a>
            </nav>
          </div>
        </article>

        <aside className='bg-white rounded-2xl p-8 md:p-12 shadow-lg mt-20 relative overflow-hidden' >
          <div className='ralative z-10'>

            <span className='absolute -top-20 -right-20 w-64 h-64 rounded-full bg-pink-500 
            opacity-40 '  aria-hidden="true"></span>

            <div className='relative z-10'>

              <h3 className='text-2xl font-bold text-gray-800 mb-6'>Our Mission</h3>

              <p className='text-gray-700 mb-6 text-lg' >Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero nesciunt, optio facere praesentium a ea dicta rerum, laudantium temporibus culpa, repudiandae quo. Sit recusandae dolores, adipisci incidunt tenetur reiciendis laboriosam.</p>

              <figure className='flex items-center'>

                <div className=' mr-4 bg-pink-100 flex items-center justify-center rounded-full w-12 h-12 '>
                  <FaUserMd className='text-pink-600' aria-hidden="true" />
                </div>

                <figcaption>
                  <cite className='text-gray-800 font-semibold not-italic'>Dr.jihad Nammour</cite>
                  <p className='text-gray-700'>Dentist & Founder</p>
                </figcaption>

              </figure>
            </div>
          </div>

        </aside>

      </div>
    </section>
  )
}

export default About
