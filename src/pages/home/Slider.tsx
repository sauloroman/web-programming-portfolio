import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination, Autoplay } from 'swiper/modules'
import slice1 from '../../assets/img/1.avif'
import slice2 from '../../assets/img/2.avif'
import slice3 from '../../assets/img/3.avif'

import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'

const slides = [
  {
    title: 'HTML',
    color: '#114678',
    image: slice1,
    description:
      'Lenguaje de marcado que define la estructura del contenido en la web: textos, imágenes, formularios y más.',
    meta: {
      creado: '1993',
      creador: 'Tim Berners-Lee',
      uso: 'Estructura de páginas',
    },
    conceptosClave: ['Etiquetas', 'Semántica', 'Formularios', 'Enlaces', 'Imágenes'],
    ventajas: [
      'Sencillo y fácil de aprender',
      'Base de cualquier página web',
      'Compatibilidad total con navegadores'
    ],
    enlaceReferencia: 'https://developer.mozilla.org/es/docs/Web/HTML'
  },
  {
    title: 'CSS',
    color: '#114678',
    image: slice2,
    description:
      'Define estilos visuales: colores, fuentes, diseño adaptable, animaciones y experiencia visual del usuario.',
    meta: {
      creado: '1996',
      creador: 'Håkon Wium Lie',
      uso: 'Estilos y diseño',
    },
    conceptosClave: ['Selectores', 'Box Model', 'Flexbox', 'Grid', 'Animaciones'],
    ventajas: [
      'Control total del diseño visual',
      'Permite responsividad',
      'Mejora la experiencia del usuario'
    ],
    enlaceReferencia: 'https://developer.mozilla.org/es/docs/Web/CSS'
  },
  {
    title: 'JavaScript',
    color: '#114678',
    textColor: '#fff',
    image: slice3,
    description:
      'Lenguaje de programación que añade interactividad, lógica y dinamismo en el navegador.',
    meta: {
      creado: '1995',
      creador: 'Brendan Eich',
      uso: 'Interactividad y lógica',
    },
    conceptosClave: ['Variables', 'Funciones', 'DOM', 'Eventos', 'Fetch API'],
    ventajas: [
      'Añade interactividad a las páginas',
      'Amplia comunidad y librerías',
      'Puede usarse en frontend y backend'
    ],
    enlaceReferencia: 'https://developer.mozilla.org/es/docs/Web/JavaScript'
  },
]


export const Slider: React.FC = () => {
  return (
    <Swiper
      className="slider"
      modules={[Pagination, Autoplay]}
      spaceBetween={50}
      slidesPerView={1}
      pagination={{ clickable: true }}
      autoplay={{ delay: 3000, disableOnInteraction: false }}
      loop
    >
      {slides.map((slide, index) => (
        <SwiperSlide key={index} className='slider__slide'>
          <div
            className='slider__bg'
            style={{
              backgroundImage: `url(${slide.image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              width: '100%',
              height: '100vh',
            }}
          >
            <div
              style={{
                // backgroundColor: slide.color + '40', 
                width: '100%',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                color: slide.textColor || '#fff',
                textAlign: 'center',
                padding: '2rem',
              }}
            >
              
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  )
}
