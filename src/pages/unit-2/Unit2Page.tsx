import React, { useState } from 'react'
import { UnitLayout } from '../../layout/UnitLayout'
import unidad2 from '../../assets/img/unidad2.avif'
import { Menu } from '../../components/Menu'
import { Info } from './Info'
import { Tasks } from '../../components/Tasks'
import { PeriodicTable } from './PeriodicTable'
import { Magazine } from './Magazine'
import { tasks, tasks2, tasks3, tasks4 } from './tasks'

export const Unit2Page: React.FC = () => {

  const [currentView, setCurrentView] = useState<'unit' | 'homework'>('unit')

  return (
    <UnitLayout image={unidad2} title='Unidad 2. Desarrollo FrontEnd'>
      { currentView === 'homework' ? (
        <div className='u1-info__tasks-list'>
          <Magazine />
          <PeriodicTable />
          <Tasks titleList='Ejercicios CSS - 2da Parte' realTimeVisible={true} tasks={tasks4} />
          <Tasks titleList='Ejercicios CSS - 1ra Parte' realTimeVisible={true} tasks={tasks4} />
          <Tasks titleList='Ejercicios de Tablas y Formularios' realTimeVisible={true} tasks={tasks3} />
          <Tasks titleList='Ejercicios de HTML - 2da Parte' realTimeVisible={true} tasks={tasks2} />
          <Tasks titleList='Ejercicios de HTML - 1ra Parte' realTimeVisible={true} tasks={tasks} />
        </div>

      ) : <Info /> }
      <Menu 
        active={ currentView }
        onClickUnit={() => setCurrentView('unit')}
        onClickHW={() => setCurrentView('homework')}
      />
    </UnitLayout>
  )
}
