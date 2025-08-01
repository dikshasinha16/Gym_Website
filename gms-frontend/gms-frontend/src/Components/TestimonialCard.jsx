import React from 'react'

const TestimonialCard = ({imgSrc, name}) => {
  return (
    <div className='w-full bg-gray-900 p-4 rounded-lg w-32 flex flex-col items-center hover:scale-105 transition-transform duration-300'>
        <img src={imgSrc} alt={name} className='w-20 h-20 rounded-full mb-2'/>
        <p className='text-sm text-lime-300'>{name}</p>
    </div>
  )
}

export default TestimonialCard