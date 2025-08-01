import React from 'react'

const ExperienceSection = () => {
  return (
    <div id='exercise' className='w-full'>
        <section className='bg-black text-yellow-400 py-12 px-4 text-center'>
            <h2 className='text-4xl font-bold mb-2'>
                Experience <span className='text-red-400'>Fitness Like Never Before</span>
            </h2>
            <p className='text-gray-300 max-w-xl mx-auto mb-10'>Transform The Way You Train With Innovative Workouts, Expert Guidance, And State-Of-The-Art Facilities.</p>
            
            <div className='flex flex-col md:flex-row justify-center gap-8 max-w-6xl mx-auto'>
                {/* Card 1 */}
                <div className='bg-green-950 rounded-2xl p-6 relative max-w-md mx-auto flex flex-col items-center shadow-lg'>
                    <img src="./R2.jpg" alt="Endurance Evolution" className='rounded-2xl mb-6 object-cover h-72 w-full'/>
                    <h3 className='text-lime-400 font-semibold text-xl mb-3'>Endurance Evolution</h3>
                    <p className='text-gray-300 mb-6'>Boost Your Stamina And Endurance With Tailored Cardio Routines And Intense Workouts Designed To Keep You Moving Stronger For Longer.</p>
                    <button className='bg-lime-400 text-black font-semibold rounded-full px-8 py-2 hover:bg-lime-500 transition'>
                        Read More
                    </button>

                    <div className='absolute bottom-6 right-6 bg-red-900 rounded-xl flex items-center gap-3 px-4 py-2 shadow-lg'>
                        <img src="./h1.png" alt="Heart Rate Icon" className='w-8 h-7'/>
                        <div className='text-left'>
                            <h4 className='text-lime-400 text-lg font-semibold'>95 BPM</h4>
                            <p className='text-gray-400 text-sm'>Heart Rate</p>
                        </div>
                    </div>
                </div>
                {/* Card 2 */}
                <div className='bg-gray-900 rounded-2xl p-6 relative max-w-md mx-auto flex flex-col items-center'>
                    <img src="./R1.jpg" alt="Endurance Evolution" className='rounded-2xl mb-6 object-cover h-72 w-full'/>
                    <h3 className='text-lime-400 font-semibold text-xl mb-3'>Endurance Evolution</h3>
                    <p className='text-gray-300 mb-6'>Boost Your Stamina And Endurance With Tailored Cardio Routines And Intense Workouts Designed To Keep You Moving Stronger For Longer.</p>
                    <button className='bg-lime-400 text-black font-semibold rounded-full px-8 py-2 hover:bg-lime-500 transition'>
                        Read More
                    </button>

                    <div className='absolute bottom-6 right-6 bg-gray-800 rounded-xl flex items-center gap-3 px-4 py-2 shadow-lg'>
                        <img src="./h1.png" alt="Heart Rate Icon" className='w-8 h-7'/>
                        <div className='text-left'>
                            <h4 className='text-lime-400 text-lg font-semibold'>95 BPM</h4>
                            <p className='text-gray-400 text-sm'>Heart Rate</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </div>
  )
}

export default ExperienceSection