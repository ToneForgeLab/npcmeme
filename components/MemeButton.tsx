'use client'

import { ReactNode } from 'react'

interface MemeButtonProps {
  children: ReactNode
  onClick: () => void
  className?: string
}

const MemeButton = ({ children, onClick, className = '' }: MemeButtonProps) => {
  return (
    <button
      onClick={onClick}
      className={`
        relative px-6 py-3 font-bold text-lg uppercase
        transform transition-all duration-200
        hover:scale-110 active:scale-95
        border-4 border-black shadow-lg
        bg-yellow-400 hover:bg-yellow-300 text-black
        ${className}
      `}
      style={{
        clipPath: 'polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))',
      }}
    >
      <span className="relative z-10">{children}</span>
      <div className="absolute inset-0 bg-black opacity-0 hover:opacity-10 transition-opacity"></div>
    </button>
  )
}

export default MemeButton
