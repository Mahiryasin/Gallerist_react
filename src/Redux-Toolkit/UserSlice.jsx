import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
  success: false,
  error: false,
  passing_page: false,
  user_id:0
};

export const User = createAsyncThunk(
  "customer",
  async (action) => {
    const res = await axios.post("http://localhost:8081/authenticate", {
     username:action.username,
     password:action.password
    });
    return res.data;
  }
);

export const UserSlice = createSlice({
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
    builder.addCase(User.fulfilled, (state, action) => {
      state.user_id=action.payload.id;
      
      state.passing_page = true;
      state.success = true;
      console.log(state.user_id);
    });

    builder.addCase(User.rejected, (state, action) => {
      state.error = true;
    });
  },
});

export const { setsuccess, seterror } = UserSlice.actions;

export default UserSlice.reducer;
