import { openImage } from '../../../helpers/openImage'
import { openPage } from '../../../helpers/openPage'
import type { Task } from '../../../interface/task.interface'

export const tasks: Task[] = [
  {
    title: 'Ejercicios de HTML - Conceptos Básicos 1',
    date: '19 de septiembre de 2025 ',
    onClickFile: () => openImage('u2', ['conceptos-basicos-1.png'], 'Ejercicios de HTML - Conceptos Básicos 1'),
    onClickLive: () => openPage('https://web-development-uta-2025.netlify.app/exercises/conceptos-basicos-1')
  },
  {
    title: 'Ejercicios de HTML - Conceptos Básicos 2',
    date: '19 de septiembre de 2025 ',
    onClickFile: () => openImage('u2', ['conceptos-basicos-2.png'], 'Ejercicios de HTML - Conceptos Básicos 2'),
    onClickLive: () => openPage('https://web-development-uta-2025.netlify.app/exercises/conceptos-basicos-2')
  },
  {
    title: 'Ejercicios de HTML - Conceptos Básicos 3',
    date: '19 de septiembre de 2025 ',
    onClickFile: () => openImage('u2', ['conceptos-basicos-3.png'], 'Ejercicios de HTML - Conceptos Básicos 3'),
    onClickLive: () => openPage('https://web-development-uta-2025.netlify.app/exercises/conceptos-basicos-3')
  },
  {
    title: 'Ejercicios de HTML - Conceptos Básicos 4',
    date: '19 de septiembre de 2025 ',
    onClickFile: () => openImage('u2', ['conceptos-basicos-4.png'], 'Ejercicios de HTML - Conceptos Básicos 4'),
    onClickLive: () => openPage('https://web-development-uta-2025.netlify.app/exercises/conceptos-basicos-4')
  },
  {
    title: 'Ejercicios de HTML - Conceptos Básicos 5',
    date: '19 de septiembre de 2025 ',
    onClickFile: () => openImage('u2', ['conceptos-basicos-5.png'], 'Ejercicios de HTML - Conceptos Básicos 5'),
    onClickLive: () => openPage('https://web-development-uta-2025.netlify.app/exercises/conceptos-basicos-5')
  },
  {
    title: 'Ejercicios de HTML - Enlaces',
    date: '19 de septiembre de 2025 ',
    onClickFile: () => openImage('u2', ['enlaces.png'], 'Ejercicios de HTML - Enlaces'),
    onClickLive: () => openPage('https://web-development-uta-2025.netlify.app/exercises/enlaces')
  },
  {
    title: 'Ejercicios de HTML - Listas',
    date: '19 de septiembre de 2025 ',
    onClickFile: () => openImage('u2', ['listas.png'], 'Ejercicios de HTML - Listas'),
    onClickLive: () => openPage('https://web-development-uta-2025.netlify.app/exercises/listas')
  },
  {
    title: 'Ejercicios de HTML - Listas 2',
    date: '19 de septiembre de 2025 ',
    onClickFile: () => openImage('u2', ['listas2.png'], 'Ejercicios de HTML - Listas 2'),
    onClickLive: () => openPage('https://web-development-uta-2025.netlify.app/exercises/listas2')
  },  
]