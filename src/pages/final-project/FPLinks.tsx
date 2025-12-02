import React from 'react'
import { openPdf } from '../../helpers/openPdf'

export const FPLinks: React.FC = () => {
  return (
    <div className='final-project__section final-project__resources'>
      <h3 className='final-project__section-title'>Enlaces del Proyecto</h3>
      <div className='final-project__links'>
        <a href='https://quizzly-roman.netlify.app' target='_blank' className='project-link project-link--primary'>
          <span className='project-link__icon'>🚀</span>
          <span className='project-link__text'>Ver Demo en Vivo</span>
        </a>
        <a href='https://github.com/sauloroman/Quizz-App' target='_blank' className='project-link project-link--secondary'>
          <span className='project-link__icon'>💻</span>
          <span className='project-link__text'>Código en GitHub</span>
        </a>
        <a onClick={() => openPdf('u4', 'Quizzly. Manual de usuario. Santillán Nava Saulo Román.pdf')} className='project-link project-link--secondary'>
          <span className='project-link__icon'>📖</span>
          <span className='project-link__text'>Documentación</span>
        </a>
      </div>
    </div>
  )
}