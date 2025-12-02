import React, { useState } from 'react'
import { openPage } from '../../helpers/openPage'
import magazine1 from '../../../public/data/u3/img/revista-digital-1.png'
import magazine2 from '../../../public/data/u3/img/revista-digital-2.png'
import magazine3 from '../../../public/data/u3/img/revista-digital-3.png'

export const MagazineJS: React.FC = () => {
    const [isOpen, setIsOpen] = useState<boolean>(true)

    return (
        <div className='u1-magazine animate__animated animate__fadeInRight'>
            <header className='u1-tasks__headerTop'>
                <h1 className="u1-tasks__title">Revista Digital &mdash; JavaScript</h1>
                <i onClick={() => setIsOpen(!isOpen)} className={`bxr bx-caret-${isOpen ? 'up' : 'down'}`}></i>
            </header>

            <div className={`${!isOpen && 'u1-tasks__list--hidden'}`}>
                <p className="u1-periodic__date">
                    Fecha de entrega: 31 de octubre de 2025
                </p>

                <div className="u1-magazine__container">
                    <img src={magazine1} alt="Magazine JavaScript 1" />
                    <div className="u1-magazine__content">
                        <p>
                            Este trabajo consiste en la elaboración de una revista digital interactiva dedicada al lenguaje de programación JavaScript, una de las tecnologías más importantes y versátiles en el desarrollo web moderno. El objetivo principal de la revista es presentar, de manera clara y visual, cómo JavaScript permite agregar dinamismo, interactividad y lógica a los sitios web, complementando el uso de HTML y CSS.
                        </p> <br />
                        <p>
                            Cada sección de la revista aborda temas esenciales del lenguaje, como las variables, funciones, estructuras de control, objetos, eventos y manipulación del DOM, acompañados de ejemplos prácticos que facilitan la comprensión de su funcionamiento en proyectos reales.
                        </p>
                    </div>

                    <div>
                        <p>
                            A través de esta actividad, se busca reforzar el conocimiento adquirido sobre el uso de JavaScript en el desarrollo del lado del cliente, comprendiendo cómo sus instrucciones permiten responder a las acciones del usuario y modificar la interfaz en tiempo real.
                        </p> <br />
                        <p>
                            Además, el proyecto fomenta el pensamiento lógico y la resolución de problemas, ya que el lenguaje requiere comprender la secuencia y el flujo de ejecución del código. También se promueve el uso de buenas prácticas de programación y una estructura clara del código, aspectos fundamentales para el desarrollo de aplicaciones web mantenibles y escalables.
                        </p>
                    </div>

                    <div className="u1-magazine__img">
                        <img
                            className='u1-magazine__two-pages'
                            src={magazine2}
                            alt="Magazine JavaScript 2"
                        />
                    </div>

                    <div className="u1-magazine__img">
                        <img
                            className='u1-magazine__two-pages'
                            src={magazine3}
                            alt="Magazine JavaScript 3"
                        />
                    </div>

                    <div>
                        <p>
                            La revista digital integra recursos visuales, fragmentos de código, y ejemplos interactivos que muestran cómo se pueden crear funcionalidades dinámicas mediante JavaScript, tales como validaciones de formularios, animaciones, y actualizaciones de contenido sin recargar la página.
                        </p> <br />
                        <p>
                            De esta manera, el trabajo no solo refuerza la teoría aprendida en clase, sino que también impulsa la creatividad al aplicar el lenguaje en contextos prácticos y visuales, simulando situaciones reales del desarrollo front-end.
                        </p>
                    </div>
                </div>

                <button
                    onClick={() => openPage('https://online.fliphtml5.com/qkigw/tapp/?classId=49dded09-8986-4d72-86f5-6e8cf2db608f&assignmentId=0bd8840f-15be-4e51-95d2-250897667bb5&submissionId=8ed03d2b-f8d4-7b56-6bd4-b7fe0ca6a9c3')}
                    className='button button--file u1-magazine__button'
                >
                    <i className='bxr bx-globe-alt u1-tasks__onlineicon'></i>
                    Visitar Sitio
                </button>
            </div>
        </div>
    )
}
