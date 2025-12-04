import React from 'react'
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'

const initialState={
success:false,
error:false,
passing_page:false,
address_id:0
}

export const saveAddress=createAsyncThunk("Address",async(action)=>{
 const save_city=await axios.post("http://localhost:8081/api/city/save",{
     cityName:action.city
   });
 const save_district=await axios.post("http://localhost:8081/rest/api/district/save",{
   districtName:action.district,
   cityId:save_city.data.id
   });
   const save_neighbourd=await axios.post("http://localhost:8081/rest/api/neighborhood/save",{
    neighborhoodName:action.neighbourd,
    districtId:save_district.data.id
   });
   const save_address=await axios.post("http://localhost:8081/Rest/Api/SaveAddress",{
    street:action.street,
    neighborhoodId:save_neighbourd.data.id
   });
   return save_address.data;
})

export const AddressSlice=createSlice({
    name:"Address",
    initialState,
    reducers:{
      success_false:(state)=>{
        state.success=false;
      },
      error_false:(state)=>{
        state.error=false;
      }
    },

    extraReducers:(builder)=>{
        builder.addCase(saveAddress.fulfilled,(state,action)=>{
            console.log(action.payload);
          state.address_id=action.payload.id;
          state.passing_page=true;
          state.success=true;
          console.log(state.address_id);
        });
        builder.addCase(saveAddress.rejected,(state,action)=>{
          state.error=true;
        });

    }

    

  
})







export const { success_false,error_false} = AddressSlice.actions

export default AddressSlice.reducer