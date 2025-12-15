import React from 'react'
import { Route,Routes } from 'react-router'
import Gallerist from './Gallerist'
import App_Clon from './App_Clon'
import Record from './Record'
import RegisterPage from './RegisterPage'
import Login from './Login'
import Address_info from './Address_info'
import Account_info from './Account_info'
import İlanlar from './ilanlarım'
import İlanDetails  from "./İlanDetails"
import SatilanAraclarim from './SatilanAraclarim';
import Customer_Login from './Customer_Login'
import SatısDetails from './SatisDetails'
import SaledDetails from './SatisDetails_'

function Routers() {
  return (
    <Routes>
    <Route path='/Gallerist' element={<Gallerist/>}></Route>
    <Route path='/' element={<App_Clon/>}></Route>
    <Route path="/Anasayfa" element={<App_Clon/>}></Route>
    <Route path="/Record" element={<RegisterPage/>}></Route>
    <Route path='/Login' element={<Login/>} />
    <Route path='/Address_info' element={<Address_info/>}></Route>
    <Route path='/Account_info' element={<Account_info/>}></Route>
    <Route path='/ilanlarım' element={<İlanlar/>}></Route>
    <Route path='/satilan-araclarim' element={<SatilanAraclarim/>}></Route>
    <Route path='/İlanDetails/:id' element={<İlanDetails/>}></Route>
    <Route path="/Customer_Login" element={<Customer_Login/>}></Route>
    <Route path='/SatısDetails/:id' element={<SatısDetails/>}></Route>
    <Route path='/SaledDetails/:id' element={<SaledDetails/>}></Route>


      
    </Routes>
  )
}

export default Routers
