import React from 'react'

export const FPHero: React.FC = () => {
  return (
    <div className='final-project__hero'>
      <div className='final-project__hero-content'>
        <h2 className='final-project__subtitle'>Transformando el aprendizaje</h2>
        <p className='final-project__description'>
          QuizzlyApp es una plataforma educativa interactiva que revoluciona la forma en que 
          estudiantes y profesores crean, comparten y resuelven cuestionarios en línea.
        </p>
        <div className='final-project__badges'>
          <span className='badge'>React</span>
          <span className='badge'>TypeScript</span>
          <span className='badge'>Firebase</span>
          <span className='badge'>MongoDB</span>
        </div>
      </div>
    </div>
  )
}