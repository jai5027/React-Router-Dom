import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Navbar from './Components/Navbar'
import Product from './pages/Product'
import Footer from './Components/Footer'
import Notfound from './pages/Notfound'
import MensCollection from './pages/MensCollection'
import WomenCollection from './pages/WomenCollection'
import KidsCollection from './pages/KidsCollection'
import Courses from './pages/Courses'
import CourseDetails from './pages/CourseDetails'
import Nav2 from './Components/Nav2'

function App() {


  return (
    <div className='bg-black h-screen text-white'>
      <Navbar />
      <Footer />
      <Nav2 />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/about' element={<About />} />
        <Route path='/courses' element={<Courses />} />
        <Route path='/courses/:CourseId' element={<CourseDetails />} />

        <Route path='/product' element={<Product />} >
          <Route path='MensCollection' element={<MensCollection />} />
          <Route path='WomenCollection' element={<WomenCollection />} />
          <Route path='KidsCollection' element={<KidsCollection />} />
        </Route>

        <Route path='*' element={<Notfound />} />
      </Routes>

    </div>
  )
}

export default App
