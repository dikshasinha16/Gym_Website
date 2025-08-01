import React from 'react'


const courses = [
    {title: 'Barbell Basics', image: './Images/img1.jpeg'},
    {title: 'Kettlebell Masterclass', image: './p1.jpg'},
    {title: 'Cardio Power Boost', image: './Images/img4.jpg'},
    {title: 'Hypertrophy', image: './p2.jpg'},
    {title: 'Rope Climbing', image: './p3.jpg'},
    {title: 'TRX Suspension', image: './p4.jpg'},
]

const TrainSmarterSection = () => {
  return (
    <div className='w-full'>
        <section className=' bg-black py-16 px-6 text-center'>
            <h2 className='text-3xl sm:text-4xl md:text-5xl font-bold text-white'>
                Train Smarter <br />
                <span className='text-lime-400'>Unleash Your Potential</span>
            </h2>
            <p className='text-gray-400 mt-4 max-w-xl mx-auto text-sm sm:text-base'>Unlock your full potential with our expertly designed courses, tailored to help you maximize results in less time.</p>

            <div className='mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto'>
                {courses.map((course, index) =>(
                    <div key={index} className='relative group'>
                        {/* Image Card */}
                        <img src={course.image} alt={course.title} className='w-full h-64 object-cover rounded-xl grayscale group-hover:grayscale-0 transition duration-300'/>
                        {/* Green Corner Tag */}
                        <div className='absolute top-0 right-0 w-0 h-0 border-t-[40px] border-1-[40px] border-t-lime-400 rounded-tr-xl'></div>
                        {/* Title */}
                        <p className='text-lime-400 mt-3 font-semibold text-base sm:text-lg'>
                            {course.title}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    </div>
  )
}

export default TrainSmarterSection