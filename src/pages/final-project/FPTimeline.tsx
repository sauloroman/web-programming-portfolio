import React from 'react'

export const FPTimeline: React.FC = () => {
  return (
    <div className='final-project__section'>
      <h3 className='final-project__section-title'>Proceso de Desarrollo</h3>
      <div className='final-project__timeline'>
        <div className='timeline-item'>
          <div className='timeline-item__marker'>1</div>
          <div className='timeline-item__content'>
            <h4>Investigación y Planificación</h4>
            <p>Análisis de necesidades, definición de requisitos y diseño de arquitectura.</p>
          </div>
        </div>

        <div className='timeline-item'>
          <div className='timeline-item__marker'>2</div>
          <div className='timeline-item__content'>
            <h4>Diseño UI/UX</h4>
            <p>Creación de wireframes, prototipos y diseño de interfaz centrada en el usuario.</p>
          </div>
        </div>

        <div className='timeline-item'>
          <div className='timeline-item__marker'>3</div>
          <div className='timeline-item__content'>
            <h4>Desarrollo Backend</h4>
            <p>Implementación de API REST, base de datos y lógica de negocio.</p>
          </div>
        </div>

        <div className='timeline-item'>
          <div className='timeline-item__marker'>4</div>
          <div className='timeline-item__content'>
            <h4>Desarrollo Frontend</h4>
            <p>Construcción de componentes React, integración con API y optimización.</p>
          </div>
        </div>

        <div className='timeline-item'>
          <div className='timeline-item__marker'>5</div>
          <div className='timeline-item__content'>
            <h4>Testing y Deployment</h4>
            <p>Pruebas exhaustivas, corrección de bugs y despliegue en producción.</p>
          </div>
        </div>
      </div>
    </div>
  )
}