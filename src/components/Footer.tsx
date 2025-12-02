import React from 'react'
import utaqr from '../assets/img/uta-qr.png'
import utalogo from '../assets/img/logo-normal.png'

const currentYear = new Date().getFullYear()

export const Footer: React.FC = () => {
  return (
    <footer className='footer'>
      <div className="footer__container container">
        <div className='footer__info'>
          <img className='footer__img' src={utaqr} alt="UTA QR Code" />
          <p className='footer__text'>Escanéa el código QR <br />para aprender más acerca de los<br />programas UTA</p>
        </div>
        <div className='footer__menu'>
          <img className='footer__image' src={utalogo} alt="Uta logo" />
          <ul className='footer__list'>
            <li className='footer__item'>Saulo Román Santillán Nava</li>
            <li className='footer__item'>Teléfono: <a href="tel: 4496548073">449-654-80-73</a></li>
            <li className='footer__item'>Correo: <a href="mailto: 4496548073">romansantillan1998@outlook.com</a></li>
          </ul>
        </div>
      </div>
      <div className='container footer__rights'>
        <p>&copy; Todos los derechos reservados {currentYear}</p>
      </div>
    </footer>
  )
}
