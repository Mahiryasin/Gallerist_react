import React from 'react'
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'


const initialState={
 value:false,
 error:false
}



export const PostCar=createAsyncThunk("Car",async(action)=>{
 const save_car=await axios.post("http://localhost:8081/api/car/save",{
    
    plaka:action.values.plaka,
    brand:action.values.marka,
    model:action.values.model,
    productionYear:action.values.yil,
    price:action.values.fiyat,
    damagePrice:action.values.HasarTutarı,
    currencyCode:action.values.paraBirimi,
    statusCode:action.values.durum,
    
},{
    headers:{
        "Authorization":`Bearer ${action.token}`
    }
});
const save_photo=await axios.post("http://localhost:8081/api/car/PhotoSave",{
    car_id:save_car.data.id,
    name:action.photo
},{
    headers:{
        "Authorization":`Bearer ${action.token}`
    }
});
const save_galleristcar=await axios.post("http://localhost:8081/api/gallerist-car/save",{
    carId:save_car.data.id,
    userId:action.user_id
},{
 headers:{
        "Authorization":`Bearer ${action.token}`
 }
    });
 
return save_galleristcar.data;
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
