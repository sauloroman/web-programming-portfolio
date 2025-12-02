import React from 'react'
import { NavLink } from 'react-router-dom'

const navegacion = [
  { link: '/', title: 'Desarrollo Web', icon: 'bxr bx-cloud-alt' },
  { link: '/unidad-1', title: 'U1. Introducción', icon: 'bxr bx-globe-alt' },
  { link: '/unidad-2', title: 'U2. Frontend', icon: 'bxr bx-palette' },
  { link: '/unidad-3', title: 'U3. Backend', icon: 'bxr bx-database' },
  { link: '/unidad-4', title: 'U4. Aplicaciones', icon: 'bxr bx-window-mac' },
  { link: '/proyecto-final', title: 'Proyecto Final', icon: 'bxr bx-mobile-back-alt' },
]

export const Navigation: React.FC = () => {
  return (
    <nav className="navigation">
      <ul className="navigation__list">
        {navegacion.map(({ link, title, icon }) => (
          <li className="navigation__list" key={link}>
            <NavLink
              to={link}
              className={({ isActive }) =>
                `navigation__link ${isActive ? 'navigation__link--active' : ''}`
              }
            >
              <i className={`${icon} navigation__icon`}></i>
              {title}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
