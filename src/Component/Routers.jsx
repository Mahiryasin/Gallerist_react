import React from 'react'
import { Route,Routes } from 'react-router'
import Gallerist from './Gallerist'
import App_Clon from './App_Clon'
import Record from './Record'
import RegisterPage from './RegisterPage'
import Login from './Login'

function Routers() {
  return (
    <Routes>
    <Route path='/Gallerist' element={<Gallerist/>}></Route>
    <Route path='/' element={<App_Clon/>}></Route>
    <Route path="/Anasayfa" element={<App_Clon/>}></Route>
    <Route path="/Record" element={<RegisterPage/>}></Route>
    <Route path='/Login' element={<Login/>} />
      
    </Routes>
  )
}

export default Routers
