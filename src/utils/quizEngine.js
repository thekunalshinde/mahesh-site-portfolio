export function computeWeightedPercentage(questions, answers){
  let numerator = 0
  let denominator = 0
  for(const q of questions){
    const maxVal = Math.max(...q.options.map(o=>o.value))
    const selectedVal = answers[q.id] ?? 0
    numerator += q.weight * selectedVal
    denominator += q.weight * maxVal
  }
  const percentage = denominator === 0 ? 0 : (numerator/denominator)*100
  return Math.round(percentage)
}

export function categorizeMahesh(percentage){
  if(percentage >= 81) return {label: 'Ultra Mahesh', tier: 4}
  if(percentage >= 51) return {label: 'Hardcoded Mahesh', tier: 3}
  if(percentage >= 21) return {label: 'Kinda Mahesh', tier: 2}
  return {label: 'Not Mahesh', tier: 1}
}