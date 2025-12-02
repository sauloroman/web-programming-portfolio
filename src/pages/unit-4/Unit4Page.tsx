import React, { useState } from 'react'
import { UnitLayout } from '../../layout/UnitLayout'
import unidad4 from '../../assets/img/unidad4.avif'
import { Info } from './Info'
import { Menu } from '../../components/Menu'
import type { PresentationI } from '../../interface/presentation.interface'
import { Presentations } from '../../components/Presentations'

const presentations: PresentationI[] = [
    {
        title: 'Clasificación de los medios de publicación de una aplicación web',
        description: 'Conoce los distintos medios para publicar aplicaciones web y sus características principales.',
        unit: 'u4',
        filePath: `presentations/4. CLASIFICACIÓN DE LOS MEDIOS DE PUBLICACIÓN DE UNA APLICACIÓN WEB.pdf`
    },
    {
        title: 'Herramientas para la publicación de aplicaciones web',
        description: 'Explora las herramientas modernas y clásicas utilizadas para publicar aplicaciones web.',
        unit: 'u4',
        filePath: `presentations/5. HERRAMIENTAS PARA LA PUBLICACIÓN DE APLICACIONES WEB.pdf`
    },
    {
        title: 'Publicación local y remota',
        description: 'Aprende las diferencias entre publicar una aplicación de manera local o en un servidor remoto.',
        unit: 'u4',
        filePath: `presentations/6. PUBLICACIÓN LOCAL Y REMOTA.pdf`
    }
];

export const Unit4Page: React.FC = () => {

  const [currentView, setCurrentView] = useState<'unit' | 'homework'>('unit')

  return (
    <UnitLayout image={unidad4} title='Unidad 4. Publicación de aplicaciones web'>
      {
        currentView === 'homework'
        ? (
          <div className="u1-info__tasks-list">
            <Presentations 
              title="Clasificación de los medios de publicación de una aplicación web"
              presentations={presentations}
            />
          </div>
        ) : ( 
          <Info /> 
        )
      }
      <Menu 
        active={ currentView }
        onClickUnit={() => setCurrentView('unit')}
        onClickHW={() => setCurrentView('homework')}
      />
    </UnitLayout>
  )
}
