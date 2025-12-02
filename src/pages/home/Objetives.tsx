import React from 'react'

const objetives = [
    {
        number: '1',
        title: 'Funciones',
        text: 'Diseñar soluciones web y móviles eficientes y basadas en análisis, cumpliendo los requerimientos de la empresa mediante buenas prácticas y estándares.'
    },
    {
        number: '2',
        title: 'Capacidades',
        text: 'Diseñar funcional y arquitectónicamente la aplicación usando estructuras de datos, patrones y herramientas para definir su representación lógica y física.'
    },
    {
        number: '3',
        title: 'Criterios de desempeño',
        text: 'El reporte técnico documenta, mediante UML, la organización de funcionalidades en módulos, los flujos de usuario, las reglas de negocio y la arquitectura con sus patrones de diseño.'
    },
]

export const Objetives: React.FC = () => {
  return (
    <section className='objetives'>
        <div className="container objetives__container">
            <h2 className='objetives__title'>Objetivos de la asignatura</h2>
            <div className="objetives__items">
                {
                    objetives.map( obj => (
                        <div className='objetives__item'>
                            <header className='objetives__header'>
                                <div className={`objetives__circle objetives__circle--${obj.number}`}>{obj.number}</div>
                                <h3 className='objetives__concept'>{obj.title}</h3>
                            </header>
                            <div className='objetives__info'>
                                <p className='objetives__text'>{obj.text}</p>
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    </section>
  )
}
