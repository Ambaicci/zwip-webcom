import React from 'react'
import Navbar from './components/Navbar'
import SuperHero from './components/SuperHero'
import AnimationTest from './components/AnimationTest'
import FeaturesEnhanced from './components/FeaturesEnhanced'
import SolutionsEnhanced from './components/SolutionsEnhanced'
import CtaSection from './components/CtaSection'
import Footer from './components/Footer'
import './App.css'
import './super-hero-styles.css'
import './features-enhanced-styles.css'
import './solutions-enhanced-styles.css'

function App() {
  return (
    <div className="App">
      <Navbar />
      <SuperHero />
      <AnimationTest />
      <FeaturesEnhanced />
      <SolutionsEnhanced />
      <CtaSection />
      <Footer />
    </div>
  )
}

export default App
