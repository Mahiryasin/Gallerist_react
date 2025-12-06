import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";


export const Authentication=createAsyncThunk("Auth",async(action)=>{
 const Authenticate=await axios.post("http://localhost:8081/isauthenticate",{
    username:action.username,
    password:action.password
 });
 return Authenticate.data;
});

const initialState={
id:null,
token:"",
error:false,
success:false,
isLogin:false
}


export const AuthenticationSlice=createSlice({
    name:"Authentication",
    initialState,
    
    reducers:{
      set_success:(state)=>{
        state.success=false;
      },
      set_error:(state)=>{
        state.error=false;
      }

    },
    extraReducers:(builder)=>{
     builder.addCase(Authentication.fulfilled,(state,action)=>{
       state.id=action.payload.id;
       state.token=action.payload.token;
       state.success=true;
       state.isLogin=true;

     });
     builder.addCase(Authentication.rejected,(state,action)=>{
        console.log("rejected");
         state.error=true;
     })
    }

    

});










export const {set_success,set_error} = AuthenticationSlice.actions

export default AuthenticationSlice.reducer