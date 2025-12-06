import React from 'react'
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'
import { array } from 'yup'

const initialState={
data:{}
}

export const Get_All_Address=createAsyncThunk("GetAll_Address",async(action)=>{
const Address=await axios.get(`http://localhost:8081/user/${action.user_id}`,{
  headers:{
    "Authorization":`Bearer ${action.token}`
  }
});
return Address.data;
})


export const All_AddressSlice=createSlice({
    name:"All_Address",
    initialState,
    reducers:{
    
    },

    extraReducers:(builder)=>{
      
        builder.addCase(Get_All_Address.fulfilled,(state,action)=>{
        console.log(action.payload);
         state.data=action.payload;
        });
         builder.addCase(Get_All_Address.rejected,(state,action)=>{
         alert("server error");
        });
      

    }

    

  
})







export const { } = All_AddressSlice.actions

export default All_AddressSlice.reducer