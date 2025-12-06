import { configureStore } from '@reduxjs/toolkit'
import  galleristSlice  from './GalleristSlice'
import  AddressSlice  from './AddressSlice'
import  AccountSlice  from './AccontSlice'
import  CustomerSlice  from './CustomerSlice'
import  UserSlice from './UserSlice'
import  Authentication  from './AuthenticationSlice'
import  All_AddressSlice  from './All_AddressSlice'
export const store = configureStore({
  reducer: {
    galerist:galleristSlice,
    Address:AddressSlice,
    account:AccountSlice,
    Customer:CustomerSlice,
    User:UserSlice,
    Authentication:Authentication,
    All_Address:All_AddressSlice
   
  }
})