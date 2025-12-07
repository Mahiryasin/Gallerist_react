import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'

const initialState = {
    info_array: [],
    info_count: 0
}

export const info = createAsyncThunk("Car", async (action) => {
    const Get_info = await axios.get(`http://localhost:8081/api/gallerist-car/my-cars/${action.user_id}`, {
        headers: {
            "Authorization": `Bearer ${action.token}`
        }
    });
    return Get_info.data;
});

export const count = createAsyncThunk("count", async (action) => {
    const counter = await axios.get(`http://localhost:8081/api/gallerist-car/count/${action.user_id}`, {
        headers: {
            "Authorization": `Bearer ${action.token}`
        }
    });
    return counter.data;
});

export const fetchNewestCars = createAsyncThunk("gallerist/fetchNewest", async (action) => {
    const response = await axios.get(`http://localhost:8081/api/gallerist-car/order/new-old/${action.user_id}`, {
        headers: { "Authorization": `Bearer ${action.token}` }
    });
    return response.data;
});

export const fetchOldestCars = createAsyncThunk("gallerist/fetchOldest", async (action) => {
    const response = await axios.get(`http://localhost:8081/api/gallerist-car/order/old-new/${action.user_id}`, {
        headers: { "Authorization": `Bearer ${action.token}` }
    });
    return response.data;
});

export const deleteCar = createAsyncThunk("gallerist/deleteCar", async (action) => {
    await axios.delete(`http://localhost:8081/api/gallerist-car/delete/${action.carId}`, {
        headers: { "Authorization": `Bearer ${action.token}` }
    });
    return action.carId;
});

export const ilanSlice = createSlice({
    name: "ilan",
    initialState,
    reducers: {

    },
    extraReducers: (builder) => {
        builder.addCase(info.fulfilled, (state, action) => {
            if (Array.isArray(action.payload)) {
                state.info_array = action.payload;
            }
        }) 
        builder.addCase(info.rejected, (state, action) => {
            console.error("Info Error");
        }) 


        builder.addCase(count.fulfilled, (state, action) => {
            state.info_count = action.payload;
        }) 
        builder.addCase(count.rejected, () => {
            console.error("Count Error");
        })

   
        builder.addCase(fetchNewestCars.fulfilled, (state, action) => {
            if (Array.isArray(action.payload)) {
                state.info_array = action.payload;
            }
        }) 

   
        builder.addCase(fetchOldestCars.fulfilled, (state, action) => {
            if (Array.isArray(action.payload)) {
                state.info_array = action.payload;
            }
        }) 

        
        builder.addCase(deleteCar.fulfilled, (state, action) => {
        
            state.info_array = state.info_array.filter((value) => value.carId !== action.payload);
            
        
            state.info_count -= 1; 
        });
    }
})

export const { } = ilanSlice.actions

export default ilanSlice.reducer