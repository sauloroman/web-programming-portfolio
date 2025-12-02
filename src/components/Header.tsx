import React from 'react'
import logoUTA from '../assets/img/logo-normal.png'
import { Navigation } from './'

export const Header: React.FC = () => {
  return (
    <header className='header'>
      <img src={logoUTA} alt="UTA logo" className='header__img' />
      <Navigation />
    </header>
  )
}
