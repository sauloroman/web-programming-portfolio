import React from 'react'
import finalProject from '../../assets/img/final-project.webp'
import { Header, HeroUnit } from '../../components'
import { FPHero } from './FPHero'
import { FPFeatures } from './FPFeatures'
import { FPScreenshots } from './FPScreenshots'
import { FPTechStack } from './FPTechStack'
import { FPTimeline } from './FPTimeline'
import { FPLearnings } from './FPLearnings'
import { FPLinks } from './FPLinks'

export const FinalProject: React.FC = () => {
  return (
    <>
      <Header />
      <HeroUnit image={finalProject} title={"Proyecto Final - QuizzlyApp"} />
      <section className='final-project animate__animated animate__fadeInUp'>
        <FPHero />
        <FPFeatures />
        <FPScreenshots />
        <FPTechStack />
        <FPTimeline />
        <FPLearnings />
        <FPLinks />
      </section>
    </>
  )
}