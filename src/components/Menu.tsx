import React from 'react'

interface ActiveProps {
  value: 'unit' | 'homework',
  text: string,
  active: 'unit' | 'homework',
  onClick: () => void,
}

interface Props {
  active: 'unit' | 'homework',
  onClickUnit: () => void,
  onClickHW: () => void,
}

const MenuItem: React.FC<ActiveProps> = ({ value, text, active, onClick }) => {
  return (
    <button className={`${active === value && 'menu__item--active'} menu__item`}  onClick={ onClick }>
      <i className='bxr bx-education menu__icon'></i> 
      { text }
    </button>
  )
}

export const Menu: React.FC<Props> = ({ active, onClickUnit, onClickHW }) => {
  return (
    <aside className='menu animate__animated animate__fadeInRight'>
      <h3 className='menu__title'>Menú de opciones</h3>
      <ul className='menu__list'>
        <MenuItem value='unit' text='Aprendizaje' active={active} onClick={ onClickUnit } />
        <MenuItem value='homework' text='Trabajos' active={active} onClick={ onClickHW } />
      </ul>
    </aside>
  )
}
