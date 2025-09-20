import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import AppComponents from './components/AppComponents'

function App() {
  const [count, setCount] = useState(0)

  return (
    <AppComponents/>
  )
}

export default App
