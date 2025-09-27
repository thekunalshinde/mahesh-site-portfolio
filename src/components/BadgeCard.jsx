// src/components/BadgeCard.jsx (Static Placeholder Version)

import React from 'react'

export default function BadgeCard({ badge, isActive }) {
  if (!badge) return null

  const borderClass = isActive ? `border-4 border-dashed border-opacity-70 ${badge.color.split(' ')[1]}` : 'border-2 border-gray-700 opacity-50'
  const textClass = isActive ? `${badge.color.split(' ')[0]} font-bold` : 'text-gray-500 font-medium'

  return (
    <div 
      className={`p-4 rounded-xl shadow-lg transition-all duration-300 ${borderClass} bg-black/50`}
    >
      <div className="flex items-center space-x-4">
        {/* STATIC PLACEHOLDER */}
        <div className="w-16 h-16 flex items-center justify-center bg-gray-800 rounded-full border border-gray-700">
            <span className="text-3xl text-gray-500">🏆</span>
        </div>
        <div>
          <h3 className={`text-xl ${textClass}`}>
            {badge.title}
          </h3>
          <p className="text-sm text-gray-400 mt-1">
            {badge.description}
          </p>
        </div>
      </div>
    </div>
  )
}