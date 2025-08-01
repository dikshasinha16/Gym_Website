import React from 'react'

const CtaSection = () => {
  return (
    <div id='cta' className='w-full bg-lime-400 text-black text-center py-10 px-6'>
        <h3 className='text-2xl font-bold mb-4'>Connect Engage Transform</h3>
        <p className='mb-6'>Join A Vibrant Community For Fun Workouts, Engagement, Group Energy, And Transformation!</p>
        <div className='flec flex-col md:flex-row items-center justify-center gap-4'>
            <input type="email" placeholder='Enter Email'className='px-1 py-2 rounded-full border w-full md:w-1/3'/>
            <button className='bg-black text-lime-400 px-6 py-2 rounded=md font-semibold hover:bg-gray-800'>Join Now</button>
        </div>
    </div>
  );
};

export default CtaSection