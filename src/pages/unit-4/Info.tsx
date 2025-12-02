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
                    <td className="time-table__cell">5</td>
                    <td className="time-table__cell">5</td>
                    <td className="time-table__cell">10</td>
                </tr>
            </tbody>
        </table>

        <div className='u1-info__skills'>
            <div className='u1-info__dimension'>
                <h4>Ser y Convivir Dimensión Socioafectiva</h4>
                <p>Cultivar la capacidad de razonamiento crítico, lógico y matemático en resolución de problemas complejos, aplicando solucionescomputacionales.</p>
                <p>Incentivar la creatividad al explorar diferentes enfoques para la solución de problemas computacionales, valorando la diversidad de ideas y perspectivas</p>
            </div>
        </div>

        <h2 className='u1-info__topics'>Temas</h2>
        <ul className="u1-info__topic">
            <li>
                <h3 className='u1-info__topic-title'>4.1 Clasificación de los medios de publicación de una aplicación web</h3>
                
                <div className='u1-info__topic-dimension'>
                    <h4 className='u1-info__topic-h4'>Saber Dimensión Conceptual</h4>
                    <p>Identificar los diferentes servicios para la publicación de aplicaciones web</p>
                </div>

                <div className='u1-info__topic-dimension'>
                    <h4 className='u1-info__topic-h4'>Saber Hacer. Dimensión Actuacional</h4>
                    <p>Desarrollar aplicaciones Web que permitan la gestión de información en Bases de Datos.</p>
                </div>
            </li>
            <li>
                <h3 className='u1-info__topic-title'>4.2 Herramientas para publicación de las aplicaciones web</h3>
                
                <div className='u1-info__topic-dimension'>
                    <h4 className='u1-info__topic-h4'>Saber Dimensión Conceptual</h4>
                    <p>Identificar las herramientas para la transferencia de archivos y publicación de la aplicación web.</p>
                </div>

                <div className='u1-info__topic-dimension'>
                    <h4 className='u1-info__topic-h4'>Saber Hacer. Dimensión Actuacional</h4>
                    <p>Determinar el protocolo y la herramienta para la transferencia de archivos de acuerdo con las necesidades de la aplicación web.</p>
                </div>
            </li>
            <li>
                <h3 className='u1-info__topic-title'>4.3 Publicación local y remota</h3>
                
                <div className='u1-info__topic-dimension'>
                    <h4 className='u1-info__topic-h4'>Saber Dimensión Conceptual</h4>
                    <p>Describir los procedimientos de publicación local y remota de una aplicación web.</p>
                </div>

                <div className='u1-info__topic-dimension'>
                    <h4 className='u1-info__topic-h4'>Saber Hacer. Dimensión Actuacional</h4>
                    <p>Publicar la aplicación web de forma local y remota.</p>
                </div>
            </li>
            <li>
                <h3 className='u1-info__topic-title'>4.3 Funciones básicas de base de datos</h3>
                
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
