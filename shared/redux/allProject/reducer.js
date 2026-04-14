import { createSlice } from "@reduxjs/toolkit";
import { getAllProjects } from "./thunk";

const initialState = {
    data: [],
    isLoaded: false,
    isLoading: false,
    isError: false,
    errorMessage: null,
};

const projectsSlice = createSlice({
    name: "Projects",
    initialState,
    reducers: {},

    extraReducers: (builder) => {
        builder

            // ⏳ PENDING
            .addCase(getAllProjects.pending, (state) => {
                state.isLoading = true;
                state.isError = false;
                state.errorMessage = null;
            })

            // ✅ SUCCESS
            .addCase(getAllProjects.fulfilled, (state, action) => {
                console.log("✅ REPORT PROJECTS:", action.payload);

                state.isLoading = false;
                state.isLoaded = true;

                // 🔥 FIX HERE
                state.data = action.payload || [];
            })
            // ❌ ERROR
            .addCase(getAllProjects.rejected, (state, action) => {
                state.isLoading = false;
                state.isLoaded = true;
                state.isError = true;
                state.errorMessage =
                    action.payload || "Failed to fetch projects";
            });
    },
});

export default projectsSlice.reducer;