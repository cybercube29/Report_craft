import { createSlice } from "@reduxjs/toolkit";
import { getUsersByClient } from "./thunk";

const ClientUserSlice = createSlice({
    name: "clientUsers",
    initialState: {
        isLoading: false,
        isError: false,
        isLoaded: false, // 🔥 ADD THIS
        data: [],
    },
    reducers: {},
    extraReducers: (builder) => {

        builder.addCase(getUsersByClient.pending, (state) => {
            state.isLoading = true;
        });

        builder.addCase(getUsersByClient.fulfilled, (state, action) => {
            state.isLoading = false;
            state.isLoaded = true; // 🔥 IMPORTANT
            state.data =
                action.payload?.data?.content ||
                action.payload?.data ||
                action.payload ||
                [];
        });

        builder.addCase(getUsersByClient.rejected, (state) => {
            state.isLoading = false;
            state.isError = true;
        });
    },
});

export default ClientUserSlice.reducer;