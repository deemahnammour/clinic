import React from 'react'
import { FaClock, FaEnvelope, FaMapMarkedAlt, FaPhoneAlt } from 'react-icons/fa'
import contact from "../assets/contact.jpeg"

const Contact = () => {

    const ContactItems = [
        {
            icon: <FaMapMarkedAlt className='text-pink-600 taxt-xl' />,
            title: 'Our Location',
            content: (
                <p className='text-gray-600'>
                    123 Beaty Avenue, Medical Districk <br />
                    London
                </p>
            ),
        },
        {
            icon: <FaPhoneAlt className='text-pink-600 taxt-xl' />,
            title: 'Phone Numbers',
            content: (
                <p className='text-gray-600'>
                    Appointments: <a>+44 11 234 5678</a>  <br />
                    Emergency:<a> +44 22 234 5678 </a>
                </p>
            ),
        },
        {
            icon: <FaEnvelope className='text-pink-600 taxt-xl' />,
            title: 'Email',
            content: (
                <p className='text-gray-600'>
                    <a>info@olekclinic.com</a>
                    <a>oppion@olek.com</a>
                </p>
            ),
        },
        {
            icon: <FaClock className='text-pink-600 taxt-xl' />,
            title: 'Working Hours',
            content: (
                <p className='text-gray-600'>
                    Sunday - thursday: 9:00 AM - 8:00 PM <br />
                    friday : 2:00 PM - 9:00 PM <br />
                    Saturday : Closed
                </p>
            ),
        },
    ]

    const services = [
        { value: 'botox', lable: "Botox Treatments" },
        { value: 'fillers', lable: "Dermal Fillers" },
        { value: 'laser', lable: "laser therapy" },
        { value: 'facelift', lable: "Mon-Surgical" },
        { value: 'other', lable: "Other" },

    ]

    return (
        <article id='contact' className='bg-gradient-to-r from-pink-100 to-purple-100 py-14 overflow-hidden'>
            <div className='container mx-auto px-4'>

                <header data-aos='fade-up' data-aos-delay='400' className='text-center relative mb-10' >

                    <h1 className=' relative text-3xl md:text-4xl text-gray-800 z-10 font-bold mb-4'>Contact <span className='text-pink-600 '> Our Clinic </span> </h1>
                    <p className='relative text-lg text-gray-600 max-w-2xl mx-auto z-10' > Sequi fuga mollitia nisi dignissimos alias? Cupiditate, nam eaque? Autem </p>

                </header>
                
                <main className='flex flex-col lg:flex-row gap-12'>
                    <aside data-aos='fade-up' data-aos-delay='400' className='lg:w-2/5' >
                        <section className='bg-white rounded-2xl shadow-xl p-8 h-full'>
                            <h2 className='text-2xl font-bold text-gray-800 mb-6'>Get In Touch</h2>
                            <address className='space-y-6'>
                                {ContactItems.map((item, index) => (
                                    <article key={index} className='flex items-start'>
                                        <figure className='bg-pink-100 p-3 rounded-full mr-4 flex-shrink-0'>
                                            {item.icon}
                                        </figure>
                                        <div>
                                            <h3 className='text-gray-800 font-bold ' > {item.title} </h3>
                                            {item.content}
                                        </div>
                                    </article>
                                ))}
                            </address>
                            <figure className='mt-8 rounded-xl overflow-hidden shadow-md'>
                                <img src={contact} alt='contact' className='w-full h-60 objict-cover hover:scale-105 transition-transform duration-500'
                                    width='400' height='200' loading='lazy' />
                            </figure>
                        </section>

                    </aside>

                    <section data-aos='fade-up' data-aos-delay='400' className='lg:w-3/5'>
                        <div className='bg-white rounded-2xl shadow-xl p-8 h-full' >
                            <h2 className='text-gray-800 text-2xl font-bold mb-6'>Send Us a Message</h2>
                            <form>
                                <fieldset className='grid grid-cols-1 md:grid-cols-2 gap-2'>

                                    <div>
                                        <label className='block text-gray-600 font-medium'>Full Name</label>
                                        <input type='text' id='name' name='name'
                                            className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-1
                                                          focus:ring-pink-500 focus:border-transparent'
                                            placeholder="Your name"
                                            required />
                                    </div>

                                    <div>
                                        <label className='block text-gray-600 font-medium'>Phone Number</label>
                                        <input type='tel' id='phone' name='phone'
                                            className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-1
                                                           focus:ring-pink-500 focus:border-transparent'
                                            placeholder="+44 xx xxx xxx"
                                            required />
                                    </div>
                                </fieldset>

                                <div className='mt-3'>
                                    <label className='block text-gray-600 font-medium'>Email Address</label>
                                    <input type='email' id='email' name='email'
                                        className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-1
                                                       focus:ring-pink-500 focus:border-transparent'
                                        placeholder="Your@email.com"
                                        required />
                                </div>
                                <div className='mt-3'>
                                    <label className='block text-gray-600 font-medium '>Service Interested In </label>
                                    <select id='service' name='service'
                                        className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-1
                                                       focus:ring-pink-500 focus:border-transparent'
                                        placeholder="Selecy a service"
                                        required>
                                        <option value="">Select a service</option>
                                        {services.map((service) => (
                                            <option  key={service.value} value={service.value}>
                                                {service.lable}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className='mt-3'>
                                    <label className='block text-gray-600 font-medium '>Your Message</label>
                                    <textarea id='message' name='message' rows='5'
                                        className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-1
                                                       focus:ring-pink-500 focus:border-transparent'
                                        placeholder="Tell us about your concerns or question"
                                        required />
                                </div>
                                <div>
                                    <button type='submit' className='bg-pink-600 hover:bg-pink-700 text-white px-8 py-3 rounded-full mt-4
                                        transition shadow-lg w-full md:w-auto'
                                        aria-label='submit contact from'>Send Message</button>
                                </div>
                            </form>
                        </div>
                    </section>
                </main>
                
                <figure data-aos='fade-up' data-aos-delay='600' className='mt-16 bg-white rounded-2xl shadow-xl overflow-hidden' >
                    <iframe src='https://www.openstreetmap.org/export/embed.html?bbox=-0.12%2C51.50%2C-0.10%2C51.52&layer=mapnik'
                        width='100%'
                        height='450'
                        style={{ border: 0 }}
                        allowFullScreen=''
                        loading='lazy'
                        title='Clinic Location Map'
                        className='rounded-2xl'
                        aria-label='Map showing clinic location'>

                    </iframe>
                </figure>
            </div>
        </article>
    )
}

export default Contact
