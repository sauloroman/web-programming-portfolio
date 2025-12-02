import React, { type FormEventHandler } from 'react'
import skills from '../../assets/img/skills.avif'
import { ButtonContact } from '../../components'
import { openPdf } from '../../helpers/openPdf'

export const Skills: React.FC = () => {

    const onOpenSubjectPlan = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        openPdf("u0", "Plan de la materia.pdf");
    }

    return (
        <main className='skills'>
            <div className="skills__container">
                <div className="skills__image">
                    <img className='skills__img' src={skills} alt="Skills Image" />
                </div>
                <div className="skills__info">
                    <h2 className='skills__title'>Competencia de la asignatura</h2>
                    <p className='skills__text'>Desarrollar soluciones tecnológicas multiplataforma de software web y móvil utilizando programación orientada a objetos, frameworks, bases de datos, estándares de calidad y diseño para resolver problemas del sector productivo, con un enfoque de inclusión, compromiso con la responsabilidad social, equidad social y de género, excelencia, vanguardia, innovación social e interculturalidad.</p>
                    <a onClick={onOpenSubjectPlan} className='skills__button'>
                        <ButtonContact text='Plan de Materia' />
                    </a>
                </div>
            </div>
        </main>
  )
}
