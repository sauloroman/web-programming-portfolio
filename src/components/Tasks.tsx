import React, { useState } from 'react'
import { TaskItem } from './TaskItem'
import type { Task } from '../interface/task.interface'

interface Props {
  titleList?: string,
  tasks: Task[]
  realTimeVisible: boolean,
} 

export const Tasks: React.FC<Props> = ({ titleList = 'Trabajos realizados', realTimeVisible, tasks }) => {

  const [isOpen, setIsOpen] = useState<boolean>(true)

  return (
    <div className='u1-tasks animate__animated animate__fadeInRight'>
      <header className='u1-tasks__headerTop'>
        <h1 className="u1-tasks__title">{titleList}</h1>
        <i onClick={() => setIsOpen(!isOpen)} className={`bxr bx-caret-${isOpen ? 'up' : 'down'}`}></i>
      </header>

      <ul className={`u1-tasks__list ${!isOpen && 'u1-tasks__list--hidden'}`}>
        {
          tasks.map( (task, i) => (
            <TaskItem 
              key={task.title}
              num={i + 1}
              title={task.title}
              date={ task.date }
              onClickLive={task.onClickLive}
              onClickFile={task.onClickFile}
              realTimeVisible={realTimeVisible}
            />
          ))
        }
      </ul>
    </div>
  )
}
