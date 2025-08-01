import React, { useState } from 'react'
import { Link } from 'react-router-dom';
import AuthModal from './AuthModal';



const HomePage = () => {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <div className='w-full bg-black text-white min-h-screen font-sans relative overflow-hidden'>
        {/* Navbar */}
        <nav className='flex items-center justify-between px-8 py-6'>
          <h1 className='text-2xl font-bold text-lime-400'>FiTusion</h1>
          <ul className='flex gap-6 text-gray-300 text-sm'>
            <li className='hover:text-white cursor-pointer'>Home</li>
            <a href="#about"><li className='hover:text-white cursor-pointer'>About</li></a>
            <a href="#feature"><li className='hover:text-white cursor-pointer'>Features</li></a>
            <a href="#service"><li className='hover:text-white cursor-pointer'>Services</li></a>
            <a href="#exercise"><li className='hover:text-white cursor-pointer'>Exercise</li></a>
          </ul>
          <div className='flex gap-4'>
            <a href="#cta">
              <button className='bg-transparent border border-lime-400 text-lime-400 px-4 py-2 rounded-full hover:bg-lime-500 hover:text-black'>
              Contact Us
            </button>
            </a>
              <button onClick={() => setShowModal (true)} className='bg-lime-400 text-black px-4 py-2 rounded-full hover:bg-lime-300 font-semibold'>
              Get Started
            </button>
            <AuthModal isOpen={showModal} onClose={() => setShowModal(false)}/>
          </div>
        </nav>

        {/* Hero */}
        <div className='relative flex flex-col items-center text-center px-6'>
          <h2 className='text-5xl md:text-6xl font-extrabold leading-tight text-lime-200'>Sculpt <span className='text-white'>Your Body</span>,<br />
          Elevate<span className='text-white'>Your Spirit</span>
          </h2>

          {/* Main Image */}
          <div className='relative mt-10'>
            <img src="./Bodybuilder.jpg" alt="Bodybuilder" className='w-full max-w-xl mx-auto z-10 object-cover'/>
          </div>

          {/* Bottom Area */}
          <div className='mt-10 flex flex-col items-center'>
            <p className='text-gray-300 mb-2 text-sm'>12k+ Happy Spirits</p>
            <a href="#about">
              <button className='bg-lime-400 text-black px-6 py-3 mt-2 rounded-full hover:bg-lime-300 font-bold'>
              Let's Start &gt;&gt;&gt;
            </button>
            </a>
            <AuthModal isOpen={showModal} onClose={() => setShowModal(false)}/>
          </div>
        </div>

        {/* Prev/Next arrows */}
        <div className='absolute left-4 top-1/2 -translate-y-1/2 rotate-90 text-gray-400 text-sm'>
          Prev
        </div>
        <div className='absolute right-4 top-1/2 -translate-y-1/2 rotate-90 text-gray-400 text-sm'>
          Next
        </div>
      </div>
    </>
  );
};



export default HomePage;