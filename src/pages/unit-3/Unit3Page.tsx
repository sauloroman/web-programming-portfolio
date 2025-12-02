import React, { useState } from 'react'
import { UnitLayout } from '../../layout/UnitLayout'
import unidad3 from '../../assets/img/unidad3.avif'
import { Info } from './Info'
import { MagazineJS } from './Magazine'
import { Menu } from '../../components/Menu'
import { Tasks } from '../../components/Tasks'
import { tasks } from './tasks/tasks-1'
import { tasks2 } from './tasks/tasks-2'
import type { PresentationI } from '../../interface/presentation.interface'
import { Presentations } from '../../components/Presentations'

const presentations: PresentationI[] = [
    {
        title: 'Manejo de peticiones web',
        description: 'Domina los conceptos fundamentales de HTTP/HTTPS, métodos REST, manejo de respuestas asíncronas y consumo de APIs. Aprende a implementar fetch, axios y gestionar estados de carga en aplicaciones modernas.',
        unit: 'u3',
        filePath: `presentations/1. MANEJO DE PETICIONES WEB.pdf`
    },
    {
        title: 'Manejo de sesiones',
        description: 'Comprende la gestión de sesiones de usuario, autenticación y autorización. Explora cookies, tokens JWT, almacenamiento seguro de credenciales y técnicas para mantener la persistencia de datos entre navegaciones.',
        unit: 'u3',
        filePath: `presentations/2. MANEJO DE SESIONES.pdf`
    },
    {
        title: 'Funciones básicas de base de datos',
        description: 'Descubre operaciones CRUD, consultas SQL estructuradas, joins, índices y normalización. Aprende a diseñar esquemas eficientes y optimizar el rendimiento de tus consultas para aplicaciones escalables.',
        unit: 'u3',
        filePath: `presentations/3. FUNCIONES BÁSICAS DE BASE DE DATOS.pdf`
    }
];

export const Unit3Page: React.FC = () => {

  const [currentView, setCurrentView] = useState<'unit' | 'homework'>('unit')

  return (
    <UnitLayout image={unidad3} title='Unidad 3. Desarrollo Backend'>
      {
        currentView === 'homework'
        ? (
          <div className="u1-info__tasks-list">
            <MagazineJS />
            <Tasks tasks={tasks} titleList='Ejercicios Javascript - 1ra Parte' realTimeVisible />
            <Tasks tasks={tasks2} titleList='Ejercicios Javascript - 2da Parte' realTimeVisible />
            <Presentations presentations={presentations}/>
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
