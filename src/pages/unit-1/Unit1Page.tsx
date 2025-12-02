import React, { useState } from 'react'
import { UnitLayout } from '../../layout/UnitLayout'
import unidad1 from '../../assets/img/unidad1.avif'
import { Menu } from '../../components/Menu'
import { Info } from './Info'
import { Tasks } from '../../components/Tasks'
import { openPdf } from '../../helpers/openPdf'
import type { Task } from '../../interface/task.interface'

const tasks: Task[] = [
    {
      title: 'Conceptos generales del desarrollo web',
      date: '5 de septiembre de 2025',
      onClickFile: () => openPdf('u1', 'ConceptosGenerales.SantillanNava.240642.pdf'),
      onClickLive: () => {}
    }, 
    {
      title: 'Entornos de desarrollo web',
      date: '12 de septiembre de 2025',
      onClickFile: () => openPdf('u1', 'Entornosdedesarrolloweb.SantillanNava.pdf'),
      onClickLive: () => {}
    },
    {
      title: 'Configuración de entorno de desarrollo web.',
      date: '12 de septiembre de 2025',
      onClickFile: () => openPdf('u1', 'Configuraciondeentornodedesarrolloweb.SantillanNava.pdf'),
      onClickLive: () => {}
    }
  ]


export const Unit1Page: React.FC = () => {

  const [currentView, setCurrentView] = useState<'unit' | 'homework'>('unit')

  return (
    <UnitLayout image={unidad1}  title='Unidad 1. Introducción al desarrollo web'>
      { currentView === 'homework' ? <Tasks realTimeVisible={false} tasks={tasks} /> : <Info /> }
      <Menu 
        active={ currentView }
        onClickUnit={() => setCurrentView('unit')}
        onClickHW={() => setCurrentView('homework')}
      />
    </UnitLayout>
  )
}
