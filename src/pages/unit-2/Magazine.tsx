import React, { useState } from 'react'
import magazine1 from '../../../public/data/u2/img/revista-digital-1.png'
import magazine2 from '../../../public/data/u2/img/revista-digital-2.png'
import magazine3 from '../../../public/data/u2/img/revista-digital-3.png'
import { openPage } from '../../helpers/openPage'

export const Magazine: React.FC = () => {
    const [isOpen, setIsOpen] = useState<boolean>(true)

    return (
        <div className='u1-magazine animate__animated animate__fadeInRight'>
            <header className='u1-tasks__headerTop'>
                <h1 className="u1-tasks__title">Revista Digital &mdash; Propiedades CSS</h1>
                <i onClick={() => setIsOpen(!isOpen)} className={`bxr bx-caret-${isOpen ? 'up' : 'down'}`}></i>
            </header>

            <div className={`${!isOpen && 'u1-tasks__list--hidden'}`}>
                <p className="u1-periodic__date">
                    Fecha de entrega: 10 de octubre de 2025
                </p>

                <div className="u1-magazine__container">
                    <img src={magazine1} alt="Magazine 1" />
                    <div className="u1-magazine__content">
                        <p>Este trabajo consiste en la elaboración de una revista digital interactiva dedicada a las propiedades más importantes de CSS (Cascading Style Sheets), una de las tecnologías fundamentales en el desarrollo web. El objetivo principal de la revista es presentar, de manera clara y visual, cómo el uso adecuado de las propiedades CSS permite mejorar la apariencia, estructura y experiencia de usuario en un sitio web.</p> <br />
                        <p> Cada sección de la revista aborda un conjunto de propiedades esenciales, como las relacionadas con el diseño, el texto, los colores, las cajas y las animaciones, acompañadas de ejemplos prácticos y visuales.</p>
                    </div>
                    <div>
                        <p>A través de esta actividad, se busca reforzar el conocimiento adquirido sobre el funcionamiento del lenguaje de estilos en cascada, comprendiendo cómo influye cada propiedad en la presentación de los elementos HTML. </p> <br />

                        <p>Además, el proyecto permite aplicar principios de diseño web responsivo y buenas prácticas de maquetación, fomentando la creatividad y la capacidad para combinar código y diseño visual. La estructura de la revista también promueve la organización del contenido mediante etiquetas semánticas y el uso correcto de clases y selectores CSS.</p>
                    </div>
                    <div className="u1-magazine__img">
                        <img
                            className='u1-magazine__two-pages'
                            src={magazine2}
                            alt="Magazine 2"
                        />
                    </div>
                    <div className="u1-magazine__img">
                        <img
                            className='u1-magazine__two-pages'
                            src={magazine3}
                            alt="Magazine 3"
                        />
                    </div>
                    <div>
                        <p>Finalmente, esta revista digital no solo sirve como una herramienta de aprendizaje, sino también como un recurso de consulta para futuros proyectos web.</p> <br />

                        <p>Su elaboración contribuye a desarrollar habilidades técnicas y estéticas en el uso de CSS, fortaleciendo la comprensión de cómo  los estilos transforman una página estática en una experiencia visual atractiva y profesional. De esta manera, el trabajo integra tanto la parte técnica como la creativa del desarrollo web moderno.</p>
                    </div>
                </div>

                <button onClick={() => openPage('https://online.fliphtml5.com/pnocc/rawu/?classId=49dded09-8986-4d72-86f5-6e8cf2db608f&assignmentId=b1a17ff1-90b2-488d-9de5-ac190ea9755f&submissionId=92277bfe-d7ae-9e04-7bd0-0aa5cfa1de9c')} className='button button--file u1-magazine__button'>
                    <i className='bxr bx-globe-alt u1-tasks__onlineicon'></i>
                    Visitar Sitio
                </button>
            </div>
        </div>
    )
}
