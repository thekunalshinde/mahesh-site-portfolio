import React, { useState } from 'react'
// GSAP SCROLL REMOVED
import { questions } from '../data/questions'
import { computeWeightedPercentage, categorizeMahesh } from '../utils/quizEngine'

export default function Quiz(){
  const [answers, setAnswers] = useState({})
  const [quizResult, setQuizResult] = useState(null)

  function selectAnswer(qId, val){
    setAnswers(prev => ({...prev, [qId]: val}))
  }

  function handleSubmit(){
    // 1. Calculate Score
    const percentage = computeWeightedPercentage(questions, answers)
    const category = categorizeMahesh(percentage)
    setQuizResult({ percentage, ...category })
    
    // 2. SCROLL LOGIC REMOVED - will now require manual user scroll
    
    // 3. Optional Local Storage for Badges (simplified)
  }

  function handleReset(){
    setAnswers({})
    setQuizResult(null)
  }

  const isQuizComplete = Object.keys(answers).length === questions.length
  
  return (
    <div className="bg-black/30 p-6 rounded-lg shadow-2xl">
      <h3 className="text-2xl font-bold mb-4 border-b border-gray-700 pb-2">Quiz: How Mahesh are you?</h3>
      
      <div className="space-y-6">
        {questions.map(q=> (
          <div key={q.id}>
            <div className="text-gray-200 mb-2 text-lg">{q.text} <span className="text-sm text-gray-400 font-light">(weight {q.weight})</span></div>
            <div className="flex gap-3 flex-wrap">
              {q.options.map(o=> (
                <button 
                  key={o.id} 
                  onClick={()=>selectAnswer(q.id, o.value)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 
                  ${answers[q.id]===o.value ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30' : 'bg-white/10 text-gray-200 hover:bg-white/20'}`}>
                  {o.label}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 flex gap-4">
        <button 
          onClick={handleSubmit} 
          disabled={!isQuizComplete}
          className={`px-6 py-3 rounded-xl text-lg font-bold transition-all duration-300
          ${isQuizComplete ? 'bg-indigo-600 hover:bg-indigo-500 shadow-xl shadow-indigo-600/40' : 'bg-gray-700 text-gray-400 cursor-not-allowed'}`}>
          SUBMIT SCORE
        </button>
        <button 
          onClick={handleReset} 
          className="px-6 py-3 rounded-xl bg-white/10 text-gray-300 hover:bg-white/20 font-medium transition-colors duration-200">
          Reset</button>
      </div>

      {quizResult && (
        <div className="mt-8 p-6 rounded-xl bg-gradient-to-r from-purple-800 to-indigo-800 shadow-2xl shadow-purple-900/50 border border-purple-700" id="quiz-result">
          <div className="text-xs font-semibold uppercase tracking-widest text-white/70">Result Tier:</div>
          <div className="text-4xl font-extrabold mt-1">{quizResult.label}</div>
          <div className="text-lg mt-2 font-medium">Score: {quizResult.percentage}%</div>
          <div className="mt-4 text-sm text-white/80">Congrats — share this with Mahesh (if he approves).</div>
        </div>
      )}
    </div>
  )
}