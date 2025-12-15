import { configureStore } from '@reduxjs/toolkit'
import  galleristSlice  from './GalleristSlice'
import  AddressSlice  from './AddressSlice'
import  AccountSlice  from './AccontSlice'
import  CustomerSlice  from './CustomerSlice'
import  UserSlice from './UserSlice'
import  Authentication  from './AuthenticationSlice'
import  All_AddressSlice  from './All_AddressSlice'
import  Account_CustomerSlice  from './Account_CustomerSlice'
import  ilanSlice  from './İlanlar'
import  GetAllCarslice  from './CustomerLoginSlice'
import  satisSlice  from './SatisSlice'
export const store = configureStore({
  reducer: {
    galerist:galleristSlice,
    Address:AddressSlice,
    account:AccountSlice,
    Customer:CustomerSlice,
    User:UserSlice,
    Authentication:Authentication,
    All_Address:All_AddressSlice,
    Customer_Address_info:Account_CustomerSlice,
    ilanlarım:ilanSlice,
    CustomerLogin:GetAllCarslice,
    satis:satisSlice
   
  }
})