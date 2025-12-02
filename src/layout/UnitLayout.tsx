import React from 'react'
import { Header, HeroUnit } from '../components'
import { Footer } from '../components/Footer'

interface Props {
    children: React.ReactNode,
    title: string,
    image: string,
}

export const UnitLayout: React.FC<Props> = ({ children, title, image }) => {
  return (
    <div className='unit-layout'>
        <Header />
        <div className="unit-layout__container container">
           <HeroUnit image={image} title={title} />
           <div className="unit-layout__grid">{children}</div>
        </div>
        <Footer />
    </div>
  )
}
