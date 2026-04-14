import { createSlice } from "@reduxjs/toolkit";
import { getAllCustomers } from "./thunk";

const CustomerSlice = createSlice({
    name: "customers",
    initialState: {
        isLoading: false,
        isError: false,
        isLoaded: false, // 🔥 ADD THIS
        data: [],
    },
    reducers: {},
    extraReducers: (builder) => {

        builder.addCase(getAllCustomers.pending, (state) => {
            state.isLoading = true;
            state.isError = false;
        });

        builder.addCase(getAllCustomers.fulfilled, (state, action) => {
            state.isLoading = false;
            state.isLoaded = true; // 🔥 MOST IMPORTANT LINE
            state.data =
                action.payload?.data ||
                action.payload?.content ||
                action.payload ||
                [];
        });

        builder.addCase(getAllCustomers.rejected, (state) => {
            state.isLoading = false;
            state.isError = true;
        });
    },
});

export default CustomerSlice.reducer;