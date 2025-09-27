import React from 'react'
import Navbar from '../components/Navbar'
import HeroSlides from '../components/HeroSlides'
import QuestionModuleSection from '../section/QuestionModuleSection'
import Footer from '../section/Footer'

const Home = () => {
  return (
    <div>
      <Navbar/>
      <div className='pt-20 p-4'>
      <HeroSlides/>
      </div>
      <QuestionModuleSection/>
      <Footer/>
    </div>
  )
}

export default Home
