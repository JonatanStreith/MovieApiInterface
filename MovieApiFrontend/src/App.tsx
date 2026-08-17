import  { BrowserRouter, Routes, Route, Link } from 'react-router'

import './App.css'

import MovieListPage from './pages/MovieListPage'
import DetailsPage from './pages/DetailsPage'
import Sponsors from './pages/Sponsors'
import About from './pages/About'

function App() {

  return (
    <>
<BrowserRouter>
  <div>
    <nav className="text-xl font-bold">
      <Link to="/">Filmlista</Link> | <Link to="/About">Om oss</Link> | <Link to="/Sponsors">Våra sponsorer</Link>

    </nav>
    <hr/>

    <Routes>
      <Route path="/" element={<MovieListPage />} />
      <Route path="/About" element={<About />} />
      <Route path="/Sponsors" element={<Sponsors />} />
      <Route path="Details/:id" element={<DetailsPage />} />


    </Routes>

  </div>
</BrowserRouter>

<hr/>

    </>
  )
}

export default App

