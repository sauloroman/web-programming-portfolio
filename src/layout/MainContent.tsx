import React from 'react'

interface Props {
    children: React.ReactNode
}

export const MainContent: React.FC<Props> = ({ children }) => {
  return (
    <main className='main'>
      {children}
    </main>
  )
}
