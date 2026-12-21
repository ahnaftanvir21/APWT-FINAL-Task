import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import DashboardHeader from './DashboardHeader'
import DashboardBody from './DashboardBody'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <DashboardHeader 
        title = "Student Dashboard"
        tagline = "Trac students and courses"
      ></DashboardHeader>
      <DashboardBody></DashboardBody>
    </>
  )
}

export default App
