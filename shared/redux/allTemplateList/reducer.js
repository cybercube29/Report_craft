import { createSlice } from "@reduxjs/toolkit";
import { getAllTemplates } from "./thunk";

const initialState = {
    data: [],
    isLoading: false,
    isError: false,
    isLoaded: false,
};

const templateSlice = createSlice({
    name: "templates",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(getAllTemplates.pending, (state) => {
            state.isLoading = true;
        });

        builder.addCase(getAllTemplates.fulfilled, (state, action) => {
            state.isLoading = false;
            state.data = action.payload?.data || [];
            state.isLoaded = true;
        });

        builder.addCase(getAllTemplates.rejected, (state) => {
            state.isLoading = false;
            state.isError = true;
        });
    },
});

export default templateSlice.reducer;