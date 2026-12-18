import React from 'react'

function Hero() {
  return (
    <section className='py-16 bg-gray-100'>
        <div className='text-center'>
            <h1 className='text-4xl font-bold mx-auto'>Welcome to <span className='text-blue-500'>React Tutorial Project</span></h1>
            <br />
            <p className='text-gray-700 m-4'>Explore blogs on react technology, programming, coding, and many more topics. Learn something new everyday.</p>
            
            <button className='bg-blue-600 hover:bg-blue-950 text-white px-3.5 py-1.5 rounded-md transition'>Explore Blogs</button>
        </div>
    </section>
  )
}

export default Hero