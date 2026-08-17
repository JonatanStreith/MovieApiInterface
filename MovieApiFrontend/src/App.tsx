import {useState} from 'react'
import  { BrowserRouter, Routes, Route, Link } from 'react-router'

import './App.css'
import MovieListing from './components/MovieListing'
import ActorListing from './components/ActorListing'
import EditMovie from './components/EditMovie'

import Home from './pages/Home'
import About from './pages/About'
import MovieListPage from './pages/MovieListPage'
import DetailsPage from './pages/DetailsPage'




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
      <Route path="/About" element={<MovieListPage />} />
      <Route path="/Sponsors" element={<MovieListPage />} />
      <Route path="Details/:id" element={<DetailsPage />} />


    </Routes>

  </div>
</BrowserRouter>

<hr/>






    </>
  )
}

export default App

