import { createSlice } from "@reduxjs/toolkit";
import { getProjectById } from "./thunk";

const initialState = {
    isLoading: false,
    isError: false,
    isLoaded: false,
    data: {}, // 🔥 null ki jagah empty object
    errorMessage: null,
};

const reportProjectSlice = createSlice({
    name: "reportProject",
    initialState,
    reducers: {
        // 🔥 FULL RESET (IMPORTANT)
        resetReportProject: (state) => {
            state.isLoading = false;
            state.isError = false;
            state.isLoaded = false;
            state.data = {};
            state.errorMessage = null;
        },
    },
    extraReducers: (builder) => {
        builder

            // 🔄 LOADING
            .addCase(getProjectById.pending, (state) => {
                state.isLoading = true;
                state.isError = false;
                state.errorMessage = null;
            })

            // ✅ SUCCESS
            .addCase(getProjectById.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isLoaded = true;
                state.data = action.payload || {};
            })

            // ❌ ERROR
            .addCase(getProjectById.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.isLoaded = true;
                state.errorMessage =
                    action.payload || "Failed to fetch project";
            });
    },
});

// ✅ EXPORT CORRECT NAME
export const { resetReportProject } = reportProjectSlice.actions;
export default reportProjectSlice.reducer;