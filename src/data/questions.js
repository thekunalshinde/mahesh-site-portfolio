export const questions = [
  {
    id: 'q1',
    text: 'Do you prefer coding late at night?',
    weight: 3,
    options: [
      {id:'a', label: 'Never', value: 0},
      {id:'b', label: 'Sometimes', value: 1},
      {id:'c', label: 'Always', value: 2}
    ]
  },
  {
    id: 'q2',
    text: 'How often do you snack while coding?',
    weight: 2,
    options: [
      {id:'a', label: 'Rarely', value: 0},
      {id:'b', label: 'Often', value: 1},
      {id:'c', label: 'Constantly', value: 2}
    ]
  },
  {
    id: 'q3',
    text: 'When a bug appears, your reaction is...',
    weight: 5,
    options: [
      {id:'a', label: 'Panic', value: 0},
      {id:'b', label: 'Calmly fix', value: 1},
      {id:'c', label: 'Battle till sunrise', value: 2}
    ]
  }
]