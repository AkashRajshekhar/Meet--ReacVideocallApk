import React from 'react'
import Home from './Pages/Home'
import { Routes, Route } from "react-router-dom";
import Videoroom from './Pages/Videoroom';

const App = () => {
  return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/room/:roomId' element={<Videoroom/>}/>
    </Routes>
  )
}

export default App