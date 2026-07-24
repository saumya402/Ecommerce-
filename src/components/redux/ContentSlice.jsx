import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { data } from "react-router-dom";

export const fetchUserData = createAsyncThunk("content/fetchData",async()=>{

    const res = await axios.get(`https://node5.onrender.com/user/user/`)
    return res.data.data

})
const ContentSlice = createSlice({
    name : "content",
    initialState : {
        data : [],
        error : null,
        loading : false

    },
    reducers : {},
    extraReducers : (builder) =>{
        builder.addCase(data.pending, (state,action) => {
            state.loading = true;
           
        })
        .addCase(data.fulfilled, (state, action) => {
             state.data = action.payload;
            state.loading = false;
           
        })
        .addCase(data.rejected, (state, action) => {
            state.loading = false;
            state.error = action.error.message;
        });
    }
})

export default ContentSlice.reducer;
