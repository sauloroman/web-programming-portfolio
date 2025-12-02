import { openImage } from "../../../helpers/openImage";
import { openPage } from "../../../helpers/openPage";
import type { Task } from "../../../interface/task.interface";

export const tasks2: Task[] = [
  {
    title: 'Ejercicios de HTML - 2da Parte - Formularios 1',
    date: '25 de septiembre de 2025 ',
    onClickFile: () => openImage('u2', ['formularios-1.png'], 'Ejercicios de HTML - 2da Parte - Formularios 1'),
    onClickLive: () => openPage('https://web-development-uta-2025.netlify.app/exercises/formularios-1')
  },
  {
    title: 'Ejercicios de HTML - 2da Parte - Formularios 2',
    date: '25 de septiembre de 2025 ',
    onClickFile: () => openImage('u2', ['formularios-2.png'], 'Ejercicios de HTML - 2da Parte - Formularios 2'),
    onClickLive: () => openPage('https://web-development-uta-2025.netlify.app/exercises/formularios-2')
  },
  {
    title: 'Ejercicios de HTML - 2da Parte - Tablas 1',
    date: '25 de septiembre de 2025 ',
    onClickFile: () => openImage('u2', ['tablas-1.png'], 'Ejercicios de HTML - 2da Parte -  Tablas 1'),
    onClickLive: () => openPage('https://web-development-uta-2025.netlify.app/exercises/tablas-1')
  },
  {
    title: 'Ejercicios de HTML - 2da Parte - Tablas 2',
    date: '25 de septiembre de 2025 ',
    onClickFile: () => openImage('u2', ['tablas-2.png'], 'Ejercicios de HTML - 2da Parte -  Tablas 2'),
    onClickLive: () => openPage('https://web-development-uta-2025.netlify.app/exercises/tablas-2')
  },
  {
    title: 'Ejercicios de HTML - 2da Parte - Formularios HTML5',
    date: '25 de septiembre de 2025 ',
    onClickFile: () => openImage('u2', ['formularios-html5.png'], 'Ejercicios de HTML - 2da Parte -  Formularios HTML5'),
    onClickLive: () => openPage('https://web-development-uta-2025.netlify.app/exercises/formularios-html5')
  },
]