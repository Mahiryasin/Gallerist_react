import React from 'react'
import { Route,Routes } from 'react-router'
import Gallerist from './Gallerist'
import App_Clon from './App_Clon'
import Record from './Record'
import RegisterPage from './RegisterPage'
import Login from './Login'
import Address_info from './Address_info'

function Routers() {
  return (
    <Routes>
    <Route path='/Gallerist' element={<Gallerist/>}></Route>
    <Route path='/' element={<App_Clon/>}></Route>
    <Route path="/Anasayfa" element={<App_Clon/>}></Route>
    <Route path="/Record" element={<RegisterPage/>}></Route>
    <Route path='/Login' element={<Login/>} />
    <Route path='/Address_info' element={<Address_info/>}></Route>
      
    </Routes>
  )
}

export default Routers
