import { Routes, Route } from 'react-router-dom'
import Welcome from './pages/Welcome'
import Search from './pages/Search'
import DrinkDetails from './pages/DrinkDetails'
import NotFound from './pages/NotFound'
import Navbar from '../src/components/Navbar'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/search" element={<Search />} />
          <Route path="/drink/:id" element={<DrinkDetails />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <Footer/>
  
    </>
  )
}

export default App