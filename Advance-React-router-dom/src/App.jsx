import React from 'react'
import { Route , Routes } from 'react-router-dom'
import Navbar from './component/Navbar'
import Home from './pages/Home'
import Product from './pages/Product'
import Services from './pages/Services'
import Contact from './pages/Contact'
import About from './pages/About'
import Footer from './component/Footer'
import Not_valid_page from './component/Not_valid_page'
import Men from './pages/Men'
import Women from './pages/Women'
import Courses from './pages/Courses'
import CoursesDetail from './pages/CoursesDetail'
import Navbar2 from './component/Navbar2'


const App = () => {
  return (
    <div>
      
      <Navbar/>
      <Navbar2 />
      <Routes>
        
        <Route path='/' element={<Home />} />
        <Route path='/product' element={<Product />} />
        <Route path='/services' element={<Services />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/about' element={<About />} />
        <Route path='/product/men' element={<Men />} />
        <Route path='/product/women' element={<Women />} />
        <Route path='/courses' element={<Courses />} />
        <Route path='/courses/:id' element={<CoursesDetail />} />

        
        <Route path='*' element={<Not_valid_page />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App