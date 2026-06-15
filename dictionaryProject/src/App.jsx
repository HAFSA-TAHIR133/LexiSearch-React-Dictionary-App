import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import {Route,Routes} from 'react-router-dom'
import Home from './pages/Home.jsx'
import WordDetails from './pages/WordDetails.jsx'

function App() {

  return (
    <>
      <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/wordDetails/:word' element={<WordDetails />} />
      </Routes>
    </>
  )
}

export default App
