import React from 'react'

interface Props {
  text: string,
  className?: string,
  onClick?: () => any,
}

export const ButtonContact: React.FC<Props> = ({ text, className = '', onClick }) => {
  return (
    <button onClick={onClick} className={`button button--ca ${className}`}>
        {text}
    </button>
  )
}
