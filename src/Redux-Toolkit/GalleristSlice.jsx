import React from 'react'
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'


const initialState={
 value:false,
 error:false
}

export const PostCar=createAsyncThunk("Car",async(action)=>{
 const save_car=await axios.post("http://localhost:8081/api/car/save",{
    plaka:action.plaka,
    brand:action.marka,
    model:action.model,
    productionYear:action.yil,
    price:action.fiyat,
    damagePrice:action.HasarTutarı,
    currencyCode:action. paraBirimi,
    statusCode:action.durum
});
  return save_car.data;
})

export const galleristSlice=createSlice({
    name:"gallerist",
    initialState,
    reducers:{
        setvalue:(state)=>{
          state.value=false;
        },
        seterror:(state)=>{
            state.error=false;
        }
        
    },
    extraReducers:(builder)=>{
        builder.addCase(PostCar.fulfilled,(state,action)=>{
            state.value=true;
        })
        builder.addCase(PostCar.rejected,(state,action)=>{
            state.error=true;
        })

    }

    


})


export const {seterror,setvalue } = galleristSlice.actions

export default galleristSlice.reducer
