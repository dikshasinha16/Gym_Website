import React from 'react'

const logos = [
    '/logos/armour.svg',
    '/logos/puma.png',
    '/logos/armour.svg',
    '/logos/puma.png',
    '/logos/armour.svg',
    '/logos/puma.png',
    '/logos/armour.svg',
    '/logos/puma.png',
    '/logos/armour.svg',
    '/logos/puma.png',
    '/logos/armour.svg',
    '/logos/puma.png',
];

const HomeFeaturesSection = () => {
  return (
    <div className='w-full bg-black text-white py-16 px-4'>
        {/* Brand Logos */}
        <div className='flex flex-wrap justify-center items-center gap-20 mb-10'>
            {logos.map((logo, idx)=>(
                <img key={idx} src={logo} alt="brand logo" className='h-8 grayscale opacity-70 hover:opacity-100 hover:grayscale-0 transition'/>
            ))}
        </div>
        {/* inspire section */}
        <div id='about' className="text-center mb-16">
        <h2 className="text-4xl font-bold">
          Inspired to <span className="text-lime-400">Inspire Your Best Self</span>
        </h2>
        <p className="text-gray-400 mt-4 max-w-xl mx-auto">
          Drive your passion for achieving a healthier, stronger, and more confident you.
        </p>
      </div>

      {/* Features */}
      <div id='feature' className="bg-neutral-900 rounded-xl px-6 py-10 flex flex-col md:flex-row justify-between items-center gap-8 max-w-6xl mx-auto mb-16">
        <div className="grid grid-cols-2 gap-6 text-sm text-gray-200 w-full md:w-2/3">
          <FeatureItem text="Nutrition Guidance" />
          <FeatureItem text="Expert Trainers" />
          <FeatureItem text="Progress Tracking" />
          <FeatureItem text="Premium Membership" />
          <FeatureItem text="Community Support" />
          <FeatureItem text="Next-Level Fitness Goals" />
        </div>
        <img src="./public/model.jpg" alt="fit model" className="w-[100px] md:w-[350px] rounded-md" />
      </div>
        {/* What sets us apart  */}
        <div className='text-center mb-10'>
            <h2 className='text-4xl font-bold'>
                Discover <span className='text-lime-400'>What Sets Us Apart</span>
            </h2>
            <p className='text-gray-400 mt-4 max-w-xl mx-auto'>
                 We deliver a fitness experience that's truly one-of-a-kind. Explore how we help you achieve your fitness goals at scale.
            </p>
        </div>
        {/* cards */}
        <div id='service' className='grid grid-cols-1 md:grid-cols-4 gap-6 max-w-6xl mx-auto mt-8'>
            <TrainingCard title="Cardio Training" description="Boost your stamina and heart health with expert-led cardio routines."></TrainingCard>
            <TrainingCard title="Strength Building" description="Build muscle, increase endurance, and gain true body strength." badge="Best Pick"></TrainingCard>
            <TrainingCard title="Fat Loss" description="Burn fat efficiently with tailored workout and meal programs."></TrainingCard>
            <TrainingCard title="HIT Workouts" description="Max results in minimum time. High-intensity interval training for all levels."></TrainingCard>
            <TrainingCard title="Fat Loss" description="Burn fat efficiently with tailored workout and meal programs."></TrainingCard>
            <TrainingCard title="HIT Workouts" description="Max results in minimum time. High-intensity interval training for all levels."></TrainingCard><TrainingCard title="Fat Loss" description="Burn fat efficiently with tailored workout and meal programs."></TrainingCard>
            <TrainingCard title="HIT Workouts" description="Max results in minimum time. High-intensity interval training for all levels."></TrainingCard>
        </div>
    </div>
  )
}

function FeatureItem({text}) {
    return(
        <div className='flex items-center space-x-2'>
            <span className='text-lime-400 text-lg'>
                ✔
            </span>
            <span>
                {text}
            </span>
        </div>
    )
}

function TrainingCard ({title, description, badge}){
    return(
        <div className='bg-neutral-900 rounded-xl p-6 text-left hover:scale-105 transition'>
            <h3 className='text-xl font-bold text-white mb-2'>{title}</h3>
            <p className='text-sm text-gray-400 mb-4'>{description}</p>
            {badge && (
                <span className='bg-lime-400 text-black text-xs font-semibold px-2 py-1 rounded-full'>{badge}</span>
            )}
        </div>
    )

}

export default HomeFeaturesSection