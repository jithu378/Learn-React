import { useState } from 'react'
import {BrowserRouter,Routes,Route} from "react-router-dom"
import Register from './components/Register'
import Login from './components/Login'
import ViewBooks from './components/ViewBook'
import StoreNavbar from "./components/StoreNavbar";
import ComingSoon from "./components/ComingSoon";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path = "/" element={<Register/>}></Route>
          <Route path = "/login" element={<Login/>}></Route>
          <Route path = "/viewBooks" element={<ViewBooks/>}></Route>
          <Route path="/categories" element={<ComingSoon />} />
          <Route path="/about" element={<ComingSoon />} />
          <Route path="/contact" element={<ComingSoon />} />
          <Route path="/profile" element={<ComingSoon />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
