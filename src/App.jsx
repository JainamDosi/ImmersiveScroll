import ScrollSequence from './ScrollSequence'
import { Analytics } from '@vercel/analytics/react'
import './App.css'

function App() {
  return (
    <div className="App">
      <ScrollSequence />
      <Analytics />
    </div>
  )
}

export default App
