import './App.css'
import NavbarFunction from './components/Navbar'
import Home from './components/Home'
import Footer from './components/Footer'
import Contact from './components/Contact'
import About from './components/About'
import Projects from './components/Projects'
import Profile from './components/Profile'
import Content from './components/Form'


import {BrowserRouter, Routes, Route} from 'react-router-dom'
function App() {

  return (
    <>
    <NavbarFunction />
    
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path='/content' element={<Content />}></Route>
        <Route path="/contact" element={<Contact />}></Route>
        <Route path="/about" element={<About />}></Route>
        <Route path="/projects" element={<Projects />}></Route>
        <Route path="/Profile" element={<Profile />}></Route>
      </Routes>
    </BrowserRouter>
    
    <Footer />
    </>
  )
}

export default App
