// src/components/BadgeCabinet.jsx

import React, { useState, useEffect } from 'react'
import BadgeCard from './BadgeCard'
import { badgeData } from '../data/badgeData'

export default function BadgeCabinet() {
  const [currentTier, setCurrentTier] = useState(1) // Start at the lowest tier

  // Mock function to simulate receiving a quiz result
  // In a real app, this state would be lifted or managed by a global store
  useEffect(() => {
    // Simulate getting a quiz result after a short delay
    const timer = setTimeout(() => {
      // For demonstration, let's set a result of Tier 3 (Hardcoded Pro)
      // The Quiz component should handle this state in a final app
      setCurrentTier(3) 
    }, 1500)

    return () => clearTimeout(timer)
  }, [])

  // Create an array of badges, sorted by tier (1 to 4)
  const sortedBadges = Object.keys(badgeData).sort().map(key => ({
    tier: parseInt(key),
    ...badgeData[key]
  }))

  return (
    <div className="p-6 bg-black/30 rounded-lg shadow-2xl">
      <h3 className="text-2xl font-bold mb-4 border-b border-gray-700 pb-2">Achievement Cabinet</h3>
      <div className="space-y-4">
        {sortedBadges.map((badge) => (
          <BadgeCard 
            key={badge.tier}
            badge={badge}
            isActive={badge.tier === currentTier}
          />
        ))}
      </div>
    </div>
  )
}