import React from 'react'
import Home from './pages/Home/Home'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Login from './pages/Login/Login'
import Player from './pages/Player/Player'
// import Signup from './pages/Signup/Signup'
// import Profile from './pages/Profile/Profile'


const App = () => {
  return (
    <div>
      <Routes>
      <Route exact path='/' element={< Home />} />
      <Route exact path='/login' element={< Login />} />
      <Route exact path='/player/:id' element={<Player />} />
      {/* <Route exact path='/signup' element={< Signup />} />
      <Route exact path='/profile' element={< Profile />} /> */}
      </Routes>
    </div>
  )
}

export default App
