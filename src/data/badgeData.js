// src/data/badgeData.js

// NOTE: In a real project, these would be imports of local JSON files, 
// e.g., import tier1Lottie from '../assets/lottie/not-mahesh.json'

export const badgeData = {
  // Tier 1: Not Mahesh (Basic/Starter)
  1: {
    title: "Starter",
    description: "You're a friendly face, but the code still sleeps when you do.",
    color: "text-gray-400 border-gray-600",
    lottie: { name: 'Starter Badge', path: '/lotties/starter-lottie.json' } // Placeholder path
  },
  // Tier 2: Kinda Mahesh (Intermediate)
  2: {
    title: "Kinda Coder",
    description: "You've tasted the dark mode and the late-night sugar rush.",
    color: "text-yellow-400 border-yellow-600",
    lottie: { name: 'Kinda Badge', path: '/lotties/kinda-lottie.json' } // Placeholder path
  },
  // Tier 3: Hardcoded Mahesh (Expert)
  3: {
    title: "Hardcoded Pro",
    description: "You've earned the title. Bugs fear your coffee consumption.",
    color: "text-blue-400 border-blue-600",
    lottie: { name: 'Hardcoded Badge', path: '/lotties/pro-lottie.json' } // Placeholder path
  },
  // Tier 4: Ultra Mahesh (Legendary)
  4: {
    title: "Ultra Legend",
    description: "You are the late-night master. All hail the code guardian.",
    color: "text-purple-400 border-purple-600",
    lottie: { name: 'Ultra Badge', path: '/lotties/legend-lottie.json' } // Placeholder path
  }
}