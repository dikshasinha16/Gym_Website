import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'
import HomePage from './Components/HomePage'
import HomeFeaturesSection from './Components/HomeFeaturesSection'
import TrainSmarterSection from './Components/TrainSmarterSection'
import ExperienceSection from './Components/ExperienceSection'
import SuccessStories from './Components/SuccessStories'
import TestimonialCard from './Components/TestimonialCard'
import CtaSection from './Components/CtaSection'
import Footer from './Components/Footer'
import AuthModal from './Components/AuthModal'


function App() {
  return (
    <Router>
      <Routes>
        <Route
          path='/'
          element={
            <div className='grid w-[100%] h-screen place-items-center bg-gray-400'>
              <HomePage/>
              <HomeFeaturesSection/>
              <TrainSmarterSection/>     
              <ExperienceSection/> 
              <SuccessStories/>
              <TestimonialCard/>
              <CtaSection/>
              <Footer/>
              <AuthModal/>
            </div>
          }
          />
          <Route path='/Components/CtaSection' element={<CtaSection/>}/>
      </Routes>
    </Router>
  );
}

export default App
