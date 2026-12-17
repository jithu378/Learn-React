import { useState } from 'react'
import {BrowserRouter,Routes,Route} from "react-router-dom"
import Register from './components/Register'
import Login from './components/Login'
import ViewBooks from './components/ViewBook'
import StoreNavbar from "./components/StoreNavbar";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path = "/" element={<Register/>}></Route>
          <Route path = "/login" element={<Login/>}></Route>
          <Route path = "/viewBooks" element={<ViewBooks/>}></Route>
          <Route path="/categories" element={<Register />} />
          <Route path="/about" element={<Register />} />
          <Route path="/contact" element={<Register />} />
          <Route path="/profile" element={<Register />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
