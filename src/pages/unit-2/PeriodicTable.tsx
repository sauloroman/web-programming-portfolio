import React, { useState } from 'react'
import tablaPeriodica1 from '../../../public/data/u2/img/tabla-periodica-1.png'
import tablaPeriodica2 from '../../../public/data/u2/img/tabla-periodica-2.png'
import { openPage } from '../../helpers/openPage'

export const PeriodicTable: React.FC = () => {
    const [isOpen, setIsOpen] = useState<boolean>(true)

    return (
        <div className='u1-periodic animate__animated animate__fadeInRight'>
            <header className='u1-tasks__headerTop'>
                <h1 className="u1-tasks__title">Tabla Periodica de Etiquetas HTML</h1>
                <i onClick={() => setIsOpen(!isOpen)} className={`bxr bx-caret-${isOpen ? 'up' : 'down'}`}></i>
            </header>

            <div className={`${!isOpen && 'u1-tasks__list--hidden'}`}>
                <p className="u1-periodic__date">
                    Fecha de entrega: 30 de septiembre de 2025
                </p>

                <div className='u1-periodic__container'>
                    <div className="u1-periodic__image">
                        <img src={tablaPeriodica1} alt="" />
                    </div>
                    <div>
                        <p>El presente trabajo muestra una representación de las etiquetas HTML en formato de tabla periódica, donde cada elemento corresponde a una etiqueta específica del lenguaje.</p>  <br />

                        <p>El diseño busca emular la organización de la tabla periódica química, clasificando las etiquetas según su tipo y función dentro del documento HTML: estructurales, de texto, de formulario, de metadatos, entre otras.</p>
                    </div>

                    <div>
                        <p>Este enfoque visual permite comprender mejor la relación entre las etiquetas, sus jerarquías y sus usos más comunes, facilitando el aprendizaje de HTML de una manera más interactiva y atractiva.</p>  <br />

                        <p>Además, el proyecto refuerza el conocimiento sobre el papel que cumple cada etiqueta dentro de la estructura de una página web y su importancia en la semántica del contenido.</p>
                    </div>
                    <div className="u1-periodic__image">
                        <img src={tablaPeriodica2} alt="" />
                    </div>
                </div>

                <div className="u1-periodic__button">
                    <button onClick={() => openPage('https://tablaperiodica-proyecto.netlify.app/')} className='button button--file'>
                        <i className='bxr bx-globe-alt u1-tasks__onlineicon'></i>
                        Visitar Sitio
                    </button>
                </div>
            </div>
        </div>
    )
}
