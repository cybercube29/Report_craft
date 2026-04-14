import { createAsyncThunk } from "@reduxjs/toolkit";
import { GetClientByIdAPI, UpdateClientByIdAPI, DeleteClientByIdAPI } from "@/service/api";

// ✅ GET
export const getClientById = createAsyncThunk(
    "client/getById",
    async (clientId) => {
        const res = await GetClientByIdAPI(clientId);
        return res.data;
    }
);

// ✅ UPDATE
export const updateClientById = createAsyncThunk(
    "client/updateById",
    async ({ clientId, payload }, { rejectWithValue }) => {
        try {
            const res = await UpdateClientByIdAPI(clientId, payload);
            return res.data;
        } catch (err) {
            return rejectWithValue(err.response?.data || "Update failed");
        }
    }
);

export const deleteClientById = createAsyncThunk(
    "client/deleteById",
    async (clientId, { rejectWithValue }) => {
        try {
            const res = await DeleteClientByIdAPI(clientId);
            return { id: clientId, data: res.data };
        } catch (err) {
            return rejectWithValue(err.response?.data || "Delete failed");
        }
    }
);