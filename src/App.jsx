import { useState } from 'react'
import Logo from './assets/MovieJudge_Logo_Tranparent.png'
import { BrowserRouter, Routes, Route} from "react-router-dom";
import Best from './Pages/Best.jsx'
import Worst from './Pages/Worst.jsx'
import Watch from './Pages/Watch.jsx'
import Home from './Pages/Home.jsx' 



import './App.css'


function App() {
  return (
    <>
      <BrowserRouter>
      {/*----Nav Menu----*/}
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/best" element={<Best />}></Route>
          <Route path="/worst" element={<Worst />}></Route>
          <Route path="/to-watch" element={<Watch />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
