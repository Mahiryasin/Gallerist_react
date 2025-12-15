import React from 'react'
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'

const initialState={
data:{}
}

export const Get_Customer_Account_info=createAsyncThunk("Account_Customer-info",async(action)=>{
const Address=await axios.get(`http://localhost:8081/customer-account/${action.user_id}`,{
  headers:{
    "Authorization":`Bearer ${action.token}`
  }
});
return Address.data;
})


export const Get_Gallerist_By_Car = createAsyncThunk(
  "Gallerist/GetByCar",
  async (action) => {
    const response = await axios.get(
      `http://localhost:8081/api/gallerists/get-gallerist/${action.car_id}`,
      {
        headers: {
          Authorization: `Bearer ${action.token}`,
        },
      }
    );
    return response.data;
  }
);

export const Account_CustomerSlice=createSlice({
    name:"Account_Customer-info",
    initialState,
    reducers:{
    
    },

    extraReducers:(builder)=>{
      
        builder.addCase(Get_Customer_Account_info.fulfilled,(state,action)=>{
        console.log(action.payload);
         state.data=action.payload;
        });
         builder.addCase(Get_Customer_Account_info.rejected,(state,action)=>{
         alert("server error");
        });
      builder.addCase(Get_Gallerist_By_Car.fulfilled,(state,action)=>{
        console.log(action.payload);
         state.data=action.payload;
        });
         builder.addCase(Get_Gallerist_By_Car.rejected,(state,action)=>{
         alert("server error");
        });

    }

})







export const { } = Account_CustomerSlice.actions

export default Account_CustomerSlice.reducer