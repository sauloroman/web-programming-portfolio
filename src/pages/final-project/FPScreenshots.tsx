import React from 'react'
import proyecto1 from '../../assets/img/proyecto-1.png'
import proyecto2 from '../../assets/img/proyecto-2.png'
import proyecto3 from '../../assets/img/proyecto-3.png'
import proyecto4 from '../../assets/img/proyecto-4.png'
import proyecto5 from '../../assets/img/proyecto-5.png'
import proyecto6 from '../../assets/img/proyecto-6.png'

export const FPScreenshots: React.FC = () => {
  return (
    <div className='final-project__section final-project__screenshots'>
      <h3 className='final-project__section-title'>Capturas de Pantalla</h3>
      
      <div className="final-project__screenshots-container">
        <div className="final-project__screenshots-item">
          <img src={proyecto1} alt="Proyecto 1" />
        </div>
        <div className="final-project__screenshots-item">
          <img src={proyecto2} alt="Proyecto 1" />
        </div>
        <div className="final-project__screenshots-item">
          <img src={proyecto3} alt="Proyecto 1" />
        </div>
        <div className="final-project__screenshots-item">
          <img src={proyecto4} alt="Proyecto 1" />
        </div>
        <div className="final-project__screenshots-item">
          <img src={proyecto5} alt="Proyecto 1" />
        </div>
        <div className="final-project__screenshots-item">
          <img src={proyecto6} alt="Proyecto 1" />
        </div>
      </div>

    </div>
  )
}