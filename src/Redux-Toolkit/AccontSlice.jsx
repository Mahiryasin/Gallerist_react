import React from 'react'
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'


const initialState={
 value:false,
 error:false,
 account_id:0
}

export const Account=createAsyncThunk("account",async(action)=>{
 const save_account=await axios.post("http://localhost:8081/api/saveAccount",{
   accountNo:action.accountNo,
   iban:action.iban,
   amount:action.amount,
   currencyCode:action.currencyCode
});
  return save_account.data;
})

export const accountSlice=createSlice({
    name:"Account",
    initialState,
    reducers:{
        setsuccess:(state)=>{
          state.value=false;
        },
        seterror:(state)=>{
            state.error=false;
        }
        
    },
    extraReducers:(builder)=>{
          builder.addCase(Account.fulfilled,(state,action)=>{
                  state.passing_page=true;
                  state.success=true;
                  state.account_id=action.payload.id;
                  console.log(state.account_id);
                });
                builder.addCase(Account.rejected,(state,action)=>{
                  state.error=true;
                });

    }

    


})


export const {seterror,setsuccess } = accountSlice.actions

export default accountSlice.reducer
