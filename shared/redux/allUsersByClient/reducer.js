import { createSlice } from "@reduxjs/toolkit";
import { getAllUsersByClient } from "./thunk";

const initialState = {
    data: [],
    isLoaded: false,
    isLoading: false,
    isError: false,
    errorMessage: null,
};

const usersByClientSlice = createSlice({
    name: "UsersByClient",
    initialState,

    reducers: {},

    extraReducers: (builder) => {
        builder

            // 🔄 PENDING
            .addCase(getAllUsersByClient.pending, (state) => {
                console.log("⏳ FETCH USERS BY CLIENT...");
                state.isLoading = true;
                state.isError = false;
                state.errorMessage = null;
            })

            // ✅ SUCCESS
            .addCase(getAllUsersByClient.fulfilled, (state, action) => {
                console.log("✅ USERS BY CLIENT SUCCESS:", action.payload);

                state.isLoading = false;
                state.isLoaded = true;
                state.data = action.payload || [];
            })

            // ❌ ERROR
            .addCase(getAllUsersByClient.rejected, (state, action) => {
                console.log("❌ USERS BY CLIENT ERROR:", action.error);

                state.isLoading = false;
                state.isLoaded = true;
                state.isError = true;
                state.errorMessage =
                    action.error?.message || "Failed to fetch users";
            });
    },
});

export default usersByClientSlice.reducer;