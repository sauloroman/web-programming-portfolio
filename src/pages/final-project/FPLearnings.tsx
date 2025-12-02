import React from 'react'

export const FPLearnings: React.FC = () => {
  return (
    <div className='final-project__section'>
      <h3 className='final-project__section-title'>Retos y Aprendizajes</h3>
      <div className='final-project__learnings'>
        <div className='learning-card'>
          <h4 className='learning-card__title'>⚙️ Gestión de Estado Complejo</h4>
          <p className='learning-card__text'>
            Implementar Redux Toolkit para manejar el estado de múltiples cuestionarios, 
            usuarios y resultados de forma eficiente y escalable.
          </p>
        </div>

        <div className='learning-card'>
          <h4 className='learning-card__title'>🔐 Autenticación Segura</h4>
          <p className='learning-card__text'>
            Diseñar un sistema robusto de autenticación con JWT, refresh tokens y 
            protección contra vulnerabilidades comunes.
          </p>
        </div>

        <div className='learning-card'>
          <h4 className='learning-card__title'>📱 Diseño Responsive</h4>
          <p className='learning-card__text'>
            Crear una experiencia fluida en todos los dispositivos utilizando CSS Grid, 
            Flexbox y media queries avanzadas.
          </p>
        </div>

        <div className='learning-card'>
          <h4 className='learning-card__title'>⚡ Optimización de Rendimiento</h4>
          <p className='learning-card__text'>
            Implementar lazy loading, code splitting y optimización de imágenes para 
            mejorar los tiempos de carga.
          </p>
        </div>
      </div>
    </div>
  )
}