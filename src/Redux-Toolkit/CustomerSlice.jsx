import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
  success: false,
  error: false,
  passing_page: false,
  state1:false
};

export const Customer = createAsyncThunk(
  "customer",
  async (action) => {
    const res = await axios.post("http://localhost:8081/Request/Mapping/save", {
      firstName: action.firstName,
      lastName: action.lastName,
      tckn: action.tckn,
      birthOfDate: action.birthOfDate,
      addressId: action.addressId,
      accountId: action.accountId,
      userId:action.userId
    });
    return res.data;
  }
);

export const Gallerist = createAsyncThunk("gallerist",async(action)=>{
 
    const rest=await axios.post("http://localhost:8081/api/gallerists/save",{
        firstName:action.firstName,
        lastName:action.lastName,
        addressId:action.addressId,
        userId:action.userId
    })
    return rest.data;
})

export const customerSlice = createSlice({
  name: "Customer",
  initialState,
  reducers: {
    setsuccess: (state) => {
      state.success = false; 
    },
    seterror: (state) => {
      state.error = false;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(Customer.fulfilled, (state, action) => {
      state.state1 = true;
    });

    builder.addCase(Customer.rejected, (state, action) => {
      state.error = true;
    });

    builder.addCase(Gallerist.fulfilled, (state, action) => {
        if(state.state1){
      state.passing_page = true;
      state.success = true;
        }
      
    });
    builder.addCase(Gallerist.rejected, (state, action) => {
      state.error = true;
    });
  },
});

export const { setsuccess, seterror } = customerSlice.actions;

export default customerSlice.reducer;
