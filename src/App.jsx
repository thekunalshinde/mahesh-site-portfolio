import React from 'react'
import Hero from './components/Hero'
import Quiz from './components/Quiz'
import BadgeCabinet from './components/BadgeCabinet'

export default function App(){
  return (
    <div className="min-h-screen bg-gradient-to-b from-cinematic1 via-black to-[#050617] text-white">
      <Hero />
      <main className="max-w-6xl mx-auto p-6">
        <section className="mb-8">
          <h2 className="text-3xl font-bold">About Mahesh</h2>
          <p className="mt-3 text-gray-300">Mahesh: friendly, late-night coder, snack enthusiast. Badges below show what he 'earned' so far.</p>
        </section>

        <section className="grid lg:grid-cols-2 gap-6">
          <div className="order-2 lg:order-1">
            <BadgeCabinet />
          </div>
          <div className="order-1 lg:order-2">
            <Quiz />
          </div>
        </section>
      </main>
      <footer className="text-center text-sm py-6 text-gray-400">Be playful — get Mahesh's blessing before wide sharing.</footer>
    </div>
  )
}
