import React from 'react'

const Footer = () => {
  return (
    <div className='w-full'>
        <footer className='bg-black text-white px-6 py-10 flex flex-col md:flex-row justify-between items-center gap-4'>
            <div>
                <h4 className='text-lime-400 font-bold text-xl'>FITFusion</h4>
                <p className='text-sm text-gray-400'>Your Body. Your Results.</p>
            </div>

            <div className='flex gap-4 text-xl'>
                <a href="#"><i className='fab fa-facebook'></i></a>
                <a href="#"><i className='fab fa-linkedin'></i></a>
                <a href="#"><i className='fab fa-instagram'></i></a>
                <a href="#"><i className='fab fa-twitter'></i></a>
            </div>

            <div className='text-sm text-gray-400 text-center md:text-right'>
                <p>Contact</p>
                <p>support@fitfusion.com</p>
                <p>#FitFusionTransform</p>
            </div>
        </footer>
    </div>
  )
}

export default Footer