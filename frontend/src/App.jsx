import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Header } from './components/header/header'
import { Hero } from './sections/hero/hero'
import { About } from './sections/about/about'
import { Skills } from './sections/skills/skills.'
import { Projects } from './sections/project/projects'
import { Contact } from './sections/contact/contact'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header/>
      <main>
        <Hero/>
        {/* <About/> */}
        {/* <Skills/> */}
        {/* <Projects/> */}
        {/* <Contact/> */}
      </main>
    </>
  )
}

export default App
