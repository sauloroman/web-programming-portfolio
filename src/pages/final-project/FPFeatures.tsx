import React from 'react'

export const FPFeatures: React.FC = () => {
  return (
    <div className='final-project__section'>
      <h3 className='final-project__section-title'>Características Principales</h3>
      <div className='final-project__features'>
        <div className='feature-card'>
          <h4 className='feature-card__title'>Creación Intuitiva</h4>
          <p className='feature-card__text'>
            Interfaz amigable para crear cuestionarios personalizados con múltiples tipos 
            de preguntas: opción múltiple, verdadero/falso, y respuesta corta.
          </p>
        </div>

        <div className='feature-card'>
          <h4 className='feature-card__title'>Análisis en Tiempo Real</h4>
          <p className='feature-card__text'>
            Dashboard completo con estadísticas detalladas, progreso de estudiantes y 
            métricas de rendimiento instantáneas.
          </p>
        </div>

        <div className='feature-card'>
          <h4 className='feature-card__title'>Evaluación Inmediata</h4>
          <p className='feature-card__text'>
            Retroalimentación instantánea para estudiantes con explicaciones detalladas 
            y sugerencias de mejora.
          </p>
        </div>
      </div>
    </div>
  )
}