import React from 'react'
import stats from '../../assets/img/stats.avif'

const statsArr = [
    {
        concept: 'Cuatrimestre',
        value: '4to',
        icon: ''
    },
    {
        concept: 'Créditos',
        value: '4.69',
        icon: ''
    },
    {
        concept: 'Horas por semana',
        value: '05',
        icon: ''
    },
    {
        concept: 'Horas Totales',
        value: '75',
        icon: ''
    },
]

export const Stats: React.FC = () => {
  return (
    <main className='stats'>
        <div style={{ backgroundImage: `url(${stats})`}} className="stats__bg">
            <div className="stats__overlay"></div>
            <div className="stats__container">
                <div className="stats__grid">
                    {
                        statsArr.map( stat => (
                            <div className='stats__item'>
                                <p className='stats__concept'>{stat.concept}</p>
                                <p className='stats__value'>{stat.value}</p>
                            </div>
                        ))
                    }
                </div>
            </div>
        </div>
    </main>
  )
}
