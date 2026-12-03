import './App.css'
import NavbarFunction from './components/Navbar'
import Home from './components/Home'
import Footer from './components/Footer'
import Contact from './components/Contact'
import About from './components/About'


import {BrowserRouter, Routes, Route} from 'react-router-dom'
function App() {

  return (
    <>
    <NavbarFunction />
    
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />}></Route>
      </Routes>
    </BrowserRouter>

    <BrowserRouter>
      <Routes>
        <Route path="/contact" element={<Contact />}></Route>
      </Routes>
    </BrowserRouter>

    <BrowserRouter>
      <Routes>
        <Route path="/about" element={<About />}></Route>
      </Routes>
    </BrowserRouter>

    <Footer />
    </>
  )
}

export default App
