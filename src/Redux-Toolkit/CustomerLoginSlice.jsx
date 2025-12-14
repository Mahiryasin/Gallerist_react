import React from 'react'
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'

const initialState={
    data:[],
    min_fiyat:null,
    max_fiyat:null,
    min_tarih:null,
    max_tarih:null,
    city:null,
    currency: "TRY",
   
}

export const GetAllCar=createAsyncThunk("GetAll_Car",async(action)=>{
    const Allcar=await axios.get(`http://localhost:8081/api/car/for-purchase/${action.user_id}`,{
      headers:{
        "Authorization":`Bearer ${action.token}`
      }
    });
    return Allcar.data;
})

export const Max_price_car=createAsyncThunk("maxprice",async(action)=>{
    const max_price=await axios.get(`http://localhost:8081/api/car/max-price/${action.user_id}/${action.currency}`,{
      headers:{
        "Authorization":`Bearer ${action.token}`
      }
    });
    return max_price.data;
})

export const min_price_car=createAsyncThunk("minprice",async(action)=>{
    const min_price=await axios.get(`http://localhost:8081/api/car/min-price/${action.user_id}/${action.currency}`,{
      headers:{
        "Authorization":`Bearer ${action.token}`
      }
    });
    return min_price.data;
})


export const filter_car=createAsyncThunk("filter_car",async(action)=>{
    const filter_car=await axios.post(`http://localhost:8081/api/car/filter/${action.user_id}`,{
        minYear:action.min_tarih,
        maxYear:action.max_tarih,
        minPrice:action.min_fiyat,
        maxPrice:action.max_fiyat,
        cityName:action.city,
        currencyCode: action.currency
    },
    {
      headers:{
        "Authorization":`Bearer ${action.token}`
      },
    });
    return filter_car.data;
})

export const GetAllCarslice = createSlice({
    name: "All_Address",
    initialState,
    reducers: {
        set_min_fiyat: (state, action) => {
            state.min_fiyat =Number(action.payload);
        },
        set_max_fiyat: (state, action) => {
            state.max_fiyat=Number(action.payload);
        },
        set_min_tarih: (state, action) => {
            state.min_tarih =parseInt(action.payload);
        },
        set_max_tarih: (state, action) => {
            state.max_tarih =parseInt(action.payload);
        },
        set_city: (state, action) => {
            state.city = action.payload;
        },
        set_currency: (state, action) => {
            state.currency = action.payload;
        }
    },
    extraReducers:(builder)=>{
        builder.addCase(GetAllCar.fulfilled,(state,action)=>{
            state.data=action.payload;
        });
        builder.addCase(GetAllCar.rejected,(state,action)=>{
            console.log("error");
        });
        
        builder.addCase(filter_car.fulfilled,(state,action)=>{
            state.data=action.payload;
        });
        builder.addCase(filter_car.rejected,(state,action)=>{
            alert("server error");
        });
           builder.addCase(Max_price_car.fulfilled,(state,action)=>{           
            state.data=[];
            state.data.push(action.payload);
              
        });
         builder.addCase(min_price_car.fulfilled,(state,action)=>{           if(action.payload!=null){
            state.data=[];
            state.data.push(action.payload);
         }
         else{
           state.data=[];
         }
        
              
        });
    }
});

export const {set_min_fiyat, set_max_fiyat, set_min_tarih, set_max_tarih, set_city, set_currency } = GetAllCarslice.actions

export default GetAllCarslice.reducer