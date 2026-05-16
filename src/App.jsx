import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Text from './Testing/Text'
import Animation from './framer/Animation'
import Voice from './component/Voice'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Text />} />
        <Route path="/animation" element={<Animation/>}/>
        <Route path="/voice" element={<Voice/>}/>
      </Routes>
    </BrowserRouter>


  )
}

export default App