import { createSlice } from "@reduxjs/toolkit";
import { getClientsOverview } from "./thunk";

const clientOverviewSlice = createSlice({
    name: "clientOverview",
    initialState: {
        isLoading: false,
        isError: false,
        isLoaded: false,
        status: 0,
        data: [],
    },
    reducers: {
        resetClientOverview: (state) => {
            state.isLoaded = false;
        },
    },
    extraReducers: (builder) => {
        builder.addCase(getClientsOverview.pending, (state) => {
            state.isLoading = true;
            state.isError = false;
        });

        builder.addCase(getClientsOverview.fulfilled, (state, action) => {
            state.isLoading = false;
            state.data = action.payload?.data || [];
            state.status = action.payload?.status;
            state.isLoaded = true;
        });

        builder.addCase(getClientsOverview.rejected, (state) => {
            state.isError = true;
            state.isLoading = false;
            state.isLoaded = false;
        });
    },
});

export const { resetClientOverview } = clientOverviewSlice.actions;
export default clientOverviewSlice.reducer;