import { TypeAnimation } from 'react-type-animation';
import React from 'react'

export const Title: React.FC = () => {
  return (
    <TypeAnimation
      sequence={[
        'Desarrollo Web',
        1000, 
        'Desarrollo FrontEnd',
        1000,
        'Desarrollo BackEnd',
        1000,
        'Aplicaciones Web',
        1000
      ]}
      wrapper="span"
      speed={50}
      className='heading-special gradient portfolio-hero__title'
      repeat={Infinity}
    />
  )
}
