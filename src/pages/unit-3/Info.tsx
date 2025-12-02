import React from 'react'

export const Info: React.FC = () => {
  return (
    <div className='u1-info animate__animated animate__fadeInLeft'>
        <h1 className='ui-info__main'>Unidad de aprendizaje</h1>

        <section className='u1-info__top'>
            <p>Propósito Esperado: <span>El estudiante demostrará el proceso para el desarrollo de una aplicación web.</span></p>
        </section>

        <table className="time-table">
            <thead>
                <tr className="time-table__row time-table__row--header">
                    <th rowSpan={2} className="time-table__cell time-table__cell--header">Tiempo Asignado</th>
                    <th className="time-table__cell time-table__cell--header">Horas del Saber</th>
                    <th className="time-table__cell time-table__cell--header">Horas del Saber Hacer</th>
                    <th className="time-table__cell time-table__cell--header">Horas Totales</th>
                </tr>
            </thead>
            <tbody>
                <tr className="time-table__row">
                    <td></td>
                    <td className="time-table__cell">15</td>
                    <td className="time-table__cell">20</td>
                    <td className="time-table__cell">35</td>
                </tr>
            </tbody>
        </table>

        <div className='u1-info__skills'>
            <div className='u1-info__dimension'>
                <h4>Ser y Convivir Dimensión Socioafectiva</h4>
                <p>Cultivar la capacidad de razonamiento crítico, lógico y matemático en resolución de problemas aplicando lenguajes de programación del lado del servidor, para la resolución de problemas.</p>
                <p>Fomentar la colaboración y la comunicación efectiva en equipos de desarrollo de soluciones computacionales, reconociendo la importancia del trabajo en conjunto para alcanzar soluciones funcionales.</p>
            </div>
        </div>

        <h2 className='u1-info__topics'>Temas</h2>
        <ul className="u1-info__topic">
            <li>
                <h3 className='u1-info__topic-title'>3.1 Lenguajes de programación del lado del servidor</h3>
                
                <div className='u1-info__topic-dimension'>
                    <h4 className='u1-info__topic-h4'>Saber Dimensión Conceptual</h4>
                    <p>Identificar la sintaxis del lenguaje de programación del lado del servidor: Variables, expresiones, estructuras de control, clases.</p>
                </div>

                <div className='u1-info__topic-dimension'>
                    <h4 className='u1-info__topic-h4'>Saber Hacer. Dimensión Actuacional</h4>
                    <p>Desarrollar programas del lado del servidor.</p>
                </div>
            </li>
            <li>
                <h3 className='u1-info__topic-title'>3.2 Manejo de peticiones web</h3>
                
                <div className='u1-info__topic-dimension'>
                    <h4 className='u1-info__topic-h4'>Saber Dimensión Conceptual</h4>
                    <p>Identificar los métodos de comunicación entre cliente y servidor: get y post.</p>
                </div>

                <div className='u1-info__topic-dimension'>
                    <h4 className='u1-info__topic-h4'>Saber Hacer. Dimensión Actuacional</h4>
                    <p>Desarrollar aplicaciones Web.</p>
                </div>
            </li>
            <li>
                <h3 className='u1-info__topic-title'>3.3 Manejo de sesiones</h3>
                
                <div className='u1-info__topic-dimension'>
                    <h4 className='u1-info__topic-h4'>Saber Dimensión Conceptual</h4>
                    <p>Identificar la importancia y el funcionamiento de sesiones en ambientes Web.</p>
                </div>

                <div className='u1-info__topic-dimension'>
                    <h4 className='u1-info__topic-h4'>Saber Hacer. Dimensión Actuacional</h4>
                    <p>Desarrollar Aplicaciones Web que implementen el uso de sesiones</p>
                </div>
            </li>
            <li>
                <h3 className='u1-info__topic-title'>3.4 Funciones básicas de base de datos</h3>
                
                <div className='u1-info__topic-dimension'>
                    <h4 className='u1-info__topic-h4'>Saber Dimensión Conceptual</h4>
                    <p>Definir el proceso de conexión, inserción, modificación, eliminación y consulta de Bases de Datos desde aplicaciones Web.</p>
                </div>

                <div className='u1-info__topic-dimension'>
                    <h4 className='u1-info__topic-h4'>Saber Hacer. Dimensión Actuacional</h4>
                    <p>Desarrollar aplicaciones Web que permitan la gestión de información en Bases de Datos.</p>
                </div>
            </li>
        </ul>

    </div>
  )
}
