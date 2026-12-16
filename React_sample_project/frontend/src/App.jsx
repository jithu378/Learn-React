import { useState } from 'react'
import {BrowserRouter,Routes,Route} from "react-router-dom"
import Register from './components/Register'
import Login from './components/Login'
import Books from './components/Home'

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path = "/" element={<Register/>}></Route>
          <Route path = "/login" element={<Login/>}></Route>
          <Route path = "/home" element={<Books/>}></Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
