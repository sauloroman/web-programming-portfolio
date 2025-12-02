import React from 'react'

export const Info: React.FC = () => {
  return (
    <div className='u1-info animate__animated animate__fadeInLeft'>
        <h1 className='ui-info__main'>Unidad de aprendizaje</h1>

        <section className='u1-info__top'>
            <p>Propósito Esperado: <span>El estudiante identificará las herramientas y elementos para la estructura de un documento HTML.</span></p>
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
                    <td className="time-table__cell">5</td>
                    <td className="time-table__cell">5</td>
                    <td className="time-table__cell">10</td>
                </tr>
            </tbody>
        </table>
        
        <div className='u1-info__skills'>
            <div>
                <h4>Saber Hacer Dimensión Actuacional</h4>
                <p>Instalar y configurar el ambiente de desarrollo Web.</p>
            </div>
            
            <div>
                <h4>Ser y Convivir Dimensión Socioafectiva</h4>
                <p>Fomentar la colaboración y la comunicación efectiva en equipos de desarrollo de soluciones computacionales, reconociendo la importancia del trabajo en conjunto para alcanzar soluciones funcionales</p>
            </div>
        </div>

        <h2 className='u1-info__topics'>Temas</h2>
        <ul className='u1-info__topic'>
            <li>
                <h3 className='u1-info__topic-title'>1.1 Conceptos generales del desarrollo web</h3>
                <h4 className='u1-info__topic-h4'>Saber Dimensión Conceptual</h4>
                <p>Identificar los conceptos de aplicaciones web: Internet y web, aplicación web, frontend, back end, hosting, protocolos (http, https), modelo cliente - servidor.</p>
            </li>
            <li>
                <h3 className='u1-info__topic-title'>1.2 Entornos de desarrollo web</h3>
                <h4 className='u1-info__topic-h4'>Saber Dimensión Conceptual</h4>
                <p>Identificar las ventajas y desventajas de las herramientas del lado del cliente en el desarrollo Web. </p>
                <p>Identificar las ventajas y desventajas de las herramientas del lado del servidor en el desarrollo Web.</p>
            </li>
            <li>
                <h3 className='u1-info__topic-title'>1.3 Configuración de entorno de desarrollo web.</h3>
                <h4 className='u1-info__topic-h4'>Saber Dimensión Conceptual</h4>
                <p>Describir el proceso de instalación y configuración del ambiente de desarrollo Web.</p>
            </li>
            
        </ul>

    </div>
  )
}
