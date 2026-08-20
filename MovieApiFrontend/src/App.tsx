import  { BrowserRouter, Routes, Route, Link } from 'react-router'
import { useState, useContext } from 'react'

import './App.css'

import MovieListPage from './pages/MovieListPage'
import DetailsPage from './pages/DetailsPage'
import Sponsors from './pages/Sponsors'
import About from './pages/About'
import Button from './components/Button'
import LoginContext from './context/LoginContext'


function App() {
const [token, setToken] = useState<string>(localStorage.getItem('jwt_token') || '');

  // Spara token
  const handleLogin = (newToken: string) => {
    localStorage.setItem('jwt_token', newToken);
    setToken(newToken);
  };

  // Logga ut
  const handleLogout = () => {    //Just call this when we want to log out
    localStorage.removeItem('jwt_token');
    setToken('');
  };


  



  return (
    <>
<BrowserRouter>
  <div>
    <nav className="text-xl font-bold">
      <Link to="/">Filmlista</Link> | <Link to="/About">Om oss</Link> | <Link to="/Sponsors">Våra sponsorer</Link> {!(token=='') ? (<Button label="Logga ut" onClick={handleLogout} />) : (<></>)}

    </nav>
    <hr/>


<LoginContext.Provider value={token}>
    <Routes>
      <Route path="/" element={<MovieListPage onLogin={handleLogin} onLogout={handleLogout} />} />
      <Route path="/About" element={<About />} />
      <Route path="/Sponsors" element={<Sponsors />} />
      <Route path="Details/:id" element={<DetailsPage onLogout={handleLogout} />} />


    </Routes>

</LoginContext.Provider>

  </div>
</BrowserRouter>

<hr/>

    </>
  )
}

export default App

