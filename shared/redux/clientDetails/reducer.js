import { createSlice } from "@reduxjs/toolkit";
import {
    getClientById,
    updateClientById,
    deleteClientById,
} from "./thunk";

const initialState = {
    isLoading: false,
    isError: false,
    isLoaded: false,
    errorMessage: "",
    data: {},
};

const clientDetailsSlice = createSlice({
    name: "clientDetails",
    initialState,
    reducers: {
        resetClientDetails: () => initialState,
    },
    extraReducers: (builder) => {
        // ================== GET ==================
        builder.addCase(getClientById.pending, (state) => {
            state.isLoading = true;
            state.isError = false;
            state.errorMessage = "";
        });

        builder.addCase(getClientById.fulfilled, (state, action) => {
            state.isLoading = false;
            state.data = action.payload?.data || {};
            state.isLoaded = true;
        });

        builder.addCase(getClientById.rejected, (state, action) => {
            state.isLoading = false;
            state.isError = true;
            state.errorMessage = action.payload || "Failed to fetch client";
        });

        // ================== UPDATE ==================
        builder.addCase(updateClientById.pending, (state) => {
            state.isLoading = true;
            state.isError = false;
            state.errorMessage = "";
        });

        builder.addCase(updateClientById.fulfilled, (state, action) => {
            state.isLoading = false;
            state.data = action.payload?.data || {};
        });

        builder.addCase(updateClientById.rejected, (state, action) => {
            state.isLoading = false;
            state.isError = true;
            state.errorMessage = action.payload || "Update failed";
        });

        // ================== DELETE ==================
        builder.addCase(deleteClientById.pending, (state) => {
            state.isLoading = true;
            state.isError = false;
            state.errorMessage = "";
        });

        builder.addCase(deleteClientById.fulfilled, (state) => {
            state.isLoading = false;
            state.data = {}; // 🔥 clear detail after delete
            state.isLoaded = false;
        });

        builder.addCase(deleteClientById.rejected, (state, action) => {
            state.isLoading = false;
            state.isError = true;
            state.errorMessage = action.payload || "Delete failed";
        });
    },
});

export const { resetClientDetails } = clientDetailsSlice.actions;

export default clientDetailsSlice.reducer;