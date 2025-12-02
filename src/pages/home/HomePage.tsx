import React from 'react'
import { Header } from '../../components'
import { Hero } from './Hero'
import { Info } from './Info'
import { Skills } from './Skills'
import { Objetives } from './Objetives'
import { Footer } from '../../components/Footer'
import { Stats } from './Stats'

export const HomePage: React.FC = () => {
  return (
    <div className='home'>
        <Header />
        <Hero />
        <Info />
        <Skills />
        <Objetives />
        <Stats />
        <Footer />
    </div>
  )
}
