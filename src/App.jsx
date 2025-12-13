import React from 'react'
import Header from './Components/Header'
import Hero from './Components/Hero'
import Library from './Components/Library'
import Feature from './Components/Features'
import Status from './Components/Status'
import WhyUs from './Components/WhyUs'
import Process from './Components/Process'
import Footer from './Components/Footer'
import WhatsAppButton from './Components/WhatsappButton'
import TrustSection from './Components/TurstSection'
import Blogs from './Components/Blogs'

function App() {
  return (
    <div>
      <Header/>
      <Hero/>
      <Library/>
      <Feature/>
      <Status/>
      <WhyUs/>
      <Process/>
      <TrustSection/>
      <Blogs/>
      <WhatsAppButton/>
      <Footer/>
    </div>
  )
}

export default App