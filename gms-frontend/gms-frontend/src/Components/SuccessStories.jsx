import React from 'react'
import TestimonialCard from './TestimonialCard'

const SuccessStories = () => {
  return (
    <div className='w-full'>
        <section className='bg-black text-white px-4 py-12 md:px-16'>
            <div className='text-center mb-12'>
                <h2 className='text-4xl font-bold text-lime-400'>Your Success <br />Stories, Our Inspiration</h2>
                <p className='text-gray-400 mt-4'>See How Our Customers Have Achieved Their Goals And Start Your Journey Inside Yourself</p>
            </div>

            {/* Main Testoimonial */}
            <div className='flex flex-col md:flex-row items-center justify-center gap-8 mb-12'>
                <img src="./Test1.jpg" alt="" className='w-64 rounded-full'/>
                <div className='mx-w-xl'>
                    <p className='text-lg italic'>“I Love The Variety Of The Workouts On FitFusion. I Never Get Bored. The Programs Are Easy To Follow, And The Trainers Are So Inspiring. The FitFusion Community Keeps Me Motivated.”</p>
                    <p className='mt-4 font-semibold text-lime-400'>- Diksha Sinha.</p>
                </div>
            </div>

            <div className='flex flex-col md:flex-row items-center justify-center gap-8 mb-12'>
                <img src="./Test2.jpg" alt="" className='w-64 rounded-full'/>
                <div className='mx-w-xl'>
                    <p className='text-lg italic'>“I Love The Variety Of The Workouts On FitFusion. I Never Get Bored. The Programs Are Easy To Follow, And The Trainers Are So Inspiring. The FitFusion Community Keeps Me Motivated.”</p>
                    <p className='mt-4 font-semibold text-lime-400'>- Priya.</p>
                </div>
            </div>

            {/* Mini Carousel */}
            
        </section>
    </div>
  )
}

export default SuccessStories