import React from 'react'
import { Slider } from './Slider'
import myPhoto from '../../assets/img/photo-3.jpg'
import { Title } from '../../components/Title'

export const Hero: React.FC = () => {
  return (
    <section className='hero'>
        <section className='hero__content'>
            <p className='hero__subtitle'>
                <span className='hero__tag hero__tag--html'>
                    <i className="devicon-html5-plain"></i>
                    HTLML5
                </span>
                <span className='hero__tag hero__tag--css'>
                    <i className="devicon-css3-plain"></i>
                    CSS3
                </span> 
                <span className='hero__tag hero__tag--javascript'>
                    <i className="devicon-javascript-plain"></i>
                    Javascript
                </span>
            </p>
            <h1 className='hero__title'><Title /></h1>
            <p className='hero__text'>Este es un espacio donde transformo ideas en código y proyectos en experiencias de aprendizaje. Aquí muestro mi evolución en el desarrollo web, combinando creatividad, técnica y buenas prácticas.</p>

            <section className='hero__bottom'>
                <div className="hero__author">
                    <div className="hero__photo">
                        <img className='hero__img' src={myPhoto} alt="Saulo Román Santillán Nava" />
                    </div>
                    <div className='hero__info'>
                        <p>Saulo Román Santillán Nava</p>
                        <small>Desarrollador Web</small>
                    </div>
                </div>
                <div>
                    <a href='https://github.com/sauloroman' className='hero__icon'>
                        <i className="devicon-github-original-wordmark colored"></i>
                    </a>
                </div>
            </section>
        </section>
        <Slider />
    </section>
  )
}