import { createSlice } from "@reduxjs/toolkit";
import { getUserDetails } from "./thunk";

const getUserDetailsSlice = createSlice({
    name: "getUserDetails",
    initialState: {
        isLoading: false,
        isError: false,
        isLoaded: false,
        status: 0,
        data: {},
    },
    reducers: {
        resetUserDetails: (state) => {
            state.isLoaded = false;
        }
    },
    extraReducers: (builder) => {
        builder.addCase(getUserDetails.pending, (state) => {
            state.isLoading = true;
            state.isError = false;
        });
        builder.addCase(getUserDetails.fulfilled, (state, action) => {
            state.isLoading = false;
            state.data = action.payload;
            state.status = action.payload?.status;
            state.isLoaded = true;
        });
        builder.addCase(getUserDetails.rejected, (state) => {
            state.isError = true;
            state.isLoading = false;
            state.isLoaded = false;
        });

    }
});
export const { resetUserDetails } = getUserDetailsSlice.actions;
export default getUserDetailsSlice.reducer;