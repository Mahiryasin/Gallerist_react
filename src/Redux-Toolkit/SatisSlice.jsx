import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'

const initialState = {
    info_array: [], 
    info_count: 0 
}

export const fetchSoldCars = createAsyncThunk("satis/fetchSoldCars", async (action) => {
    const response = await axios.get(`http://localhost:8081/api/gallerist-car/sold-cars/${action.user_id}`, {
        headers: { 
            "Authorization": `Bearer ${action.token}` 
        }
    });
    return response.data;
});
export const fetchTotalEarnings = createAsyncThunk("satis/fetchTotalEarnings", async (action) => {
    const response = await axios.get(`http://localhost:8081/api/gallerist-car/total-earnings/${action.user_id}?currency=${action.currency}`, {
        headers: { "Authorization": `Bearer ${action.token}` }
    });
    return response.data;
});

export const fetchSoldCount = createAsyncThunk("satis/fetchSoldCount", async (action) => {
    const response = await axios.get(`http://localhost:8081/api/gallerist-car/soldcount/${action.user_id}`, {
        headers: { "Authorization": `Bearer ${action.token}` }
    });
    return response.data;
});

export const fetchNewestSoldCars = createAsyncThunk("satis/fetchNewest", async (action) => {
    const response = await axios.get(`http://localhost:8081/api/gallerist-car/saled/new-old/${action.user_id}`, {
        headers: { "Authorization": `Bearer ${action.token}` }
    });
    return response.data;
});

export const fetchOldestSoldCars = createAsyncThunk("satis/fetchOldest", async (action) => {
    const response = await axios.get(`http://localhost:8081/api/gallerist-car/saled/old-new/${action.user_id}`, {
        headers: { "Authorization": `Bearer ${action.token}` }
    });
    return response.data;
});

export const satisSlice = createSlice({
    name: "satis",
    initialState,
    reducers: {
    },
    extraReducers: (builder) => {
        
        builder.addCase(fetchSoldCars.fulfilled, (state, action) => {
            if (Array.isArray(action.payload)) {
                state.info_array = action.payload;
            }
        })
        builder.addCase(fetchSoldCars.rejected, (state) => {
            console.error("Satılan arabalar getirilirken hata oluştu.");
            state.info_array = [];
        })

        builder.addCase(fetchSoldCount.fulfilled, (state, action) => {
            state.info_count = action.payload;  
        })

        builder.addCase(fetchNewestSoldCars.fulfilled, (state, action) => {
            if (Array.isArray(action.payload)) {
                state.info_array = action.payload;  
            }          
        })
    

        builder.addCase(fetchOldestSoldCars.fulfilled, (state, action) => {
            if (Array.isArray(action.payload)) {
                state.info_array = action.payload; 
            }
        })
        builder.addCase(fetchTotalEarnings.fulfilled, (state, action) => {
            state.total_earnings = action.payload;
        })

        builder.addCase(fetchTotalEarnings.rejected, (state) => {
            state.total_earnings = 0;
        })

        
    }
})

export const { } = satisSlice.actions

export default satisSlice.reducer