import React from 'react'

export const FPTechStack: React.FC = () => {
  return (
    <div className='final-project__section'>
      <h3 className='final-project__section-title'>Stack Tecnológico</h3>
      <div className='final-project__tech-stack'>

        <div className='tech-category'>
          <h4 className='tech-category__title'>Frontend</h4>
          <ul className='tech-list'>
            <li>React 18 con TypeScript</li>
            <li>SASS/SCSS para estilos</li>
            <li>React Router para navegación</li>
            <li>Axios o fetch para peticiones locales</li>
            <li>Firebase SDK para consumo de Firestore</li>
          </ul>
        </div>

        <div className='tech-category'>
          <h4 className='tech-category__title'>Base de Datos</h4>
          <ul className='tech-list'>
            <li>Firestore (NoSQL)</li>
            <li>Reglas de seguridad de Firestore</li>
            <li>Colecciones y documentos para el manejo de datos</li>
          </ul>
        </div>

        <div className='tech-category'>
          <h4 className='tech-category__title'>Deployment</h4>
          <ul className='tech-list'>
            <li>Netlify para despliegue del frontend</li>
            <li>Firebase Console para administración de Firestore</li>
            <li>GitHub para control de versiones</li>
          </ul>
        </div>

      </div>
    </div>
  )
}
