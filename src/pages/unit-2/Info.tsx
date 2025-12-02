import React from 'react'

export const Info: React.FC = () => {
  return (
    <div className='u1-info animate__animated animate__fadeInLeft'>
        <h1 className='ui-info__main'>Unidad de aprendizaje</h1>

        <section className='u1-info__top'>
            <p>Propósito Esperado: <span>El estudiante utilizará los elementos de una hoja de estilos y frameworks de hojas de estilos para la creación de
            un documento HTML.</span></p>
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
                    <td className="time-table__cell">15</td>
                    <td className="time-table__cell">20</td>
                </tr>
            </tbody>
        </table>

        <h2 className='u1-info__topics'>Temas</h2>
        <ul className='u1-info__topic'>
            <li>
                <h3 className='u1-info__topic-title'>2.1 Estructura del lenguaje de marcado de hipertexto (HTML)</h3>
                
                <div className='u1-info__topic-dimension'>
                    <h4 className='u1-info__topic-h4'>Saber Dimensión Conceptual</h4>
                    <p>Explicar los elementos de HTML5 para formar la estructura general de documentos: DOM (Document Object Model), etiquetas de presentación, etiquetas de estructura, metadatos, creación de formularios</p>
                </div>

                <div className='u1-info__topic-dimension'>
                    <h4 className='u1-info__topic-h4'>Saber Hacer Dimensión Actuacional</h4>
                    <p>Implementar documentos HTML.</p>
                    <p>Crear formularios HTML.</p>
                </div>

                <div className='u1-info__topic-dimension'>
                    <h4 className='u1-info__topic-h4'>Ser y Convivir. Dimensión Socioafectiva</h4>
                    <p>Cultivar la capacidad de razonamiento crítico, lógico y matemático en resolución de problemas aplicando técnicas de diseño web, para la resolución de problemas.</p>
                </div>
            </li>
            <li>
                <h3 className='u1-info__topic-title'>2.2 Hojas de estilos en cascada (CSS)</h3>
                
                <div className='u1-info__topic-dimension'>
                    <h4 className='u1-info__topic-h4'>Saber Dimensión Conceptual</h4>
                    <p>Describir los conceptos y reglas de usabilidad de interfaces Web.</p>
                    <p>Describir los elementos de hojas de estilo en cascada. (CSS y CSS3)</p>
                    <p>Identificar conceptos de diseño responsivo.</p>
                    <p>Identificar frameworks de diseño responsivo.</p>
                </div>

                <div className='u1-info__topic-dimension'>
                    <h4 className='u1-info__topic-h4'>Saber Hacer Dimensión Actuacional</h4>
                    <p>Diseñar la presentación de documentos HTML en hojas de estilo en cascada</p>
                    <p>Desarrollar sitios Web responsivos en frameworks.</p>                
                </div>

                <div className='u1-info__topic-dimension'>
                    <h4 className='u1-info__topic-h4'>Ser y Convivir. Dimensión Socioafectiva</h4>
                    <p>Fomentar la colaboración y la comunicación efectiva en equipos de desarrollo de soluciones computacionales, reconociendo la importancia del trabajo en conjunto para alcanzar soluciones funcionales</p>               
                </div>
               
            </li>
            <li>
                <h3 className='u1-info__topic-title'>2.3 ntroducción a javascript </h3>

                <div className='u1-info__topic-dimension'>
                    <h4 className='u1-info__topic-h4'>Saber Dimensión Conceptual</h4>
                    <p>Describir los conceptos básicos de javascript.</p>
                    <p>Describir los principales eventos de javascript</p>
                    <p>Identificar frameworks de javascript.</p>
                </div>

                <div className='u1-info__topic-dimension'>
                    <h4 className='u1-info__topic-h4'>Saber Hacer Dimensión Actuacional</h4>
                    <p>Integrar selectores y métodos de acceso al DOM.</p>
                    <p>Diseñar interacciones mediante selectores, eventos y funciones.</p>
                </div>
            </li>
            
        </ul>

    </div>
  )
}
