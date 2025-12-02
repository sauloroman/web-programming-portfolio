import React from 'react'

interface Props {
    title: string,
    image: string
}

export const HeroUnit: React.FC<Props> = ({ title, image }) => {
  return (
    <div className='hero-unit animate__animated animate__fadeInDown' style={{ backgroundImage: `url(${image})`}}>
        <div className="hero-unit__overlay"></div>
        <div className={`hero-unit__container`}>
            <div className="hero-unit__titleBox">
                <h1 className='hero-unit__title'>{title}</h1>
            </div>
        </div>
    </div>
  )
}
