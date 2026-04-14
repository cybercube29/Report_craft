import { createAsyncThunk } from "@reduxjs/toolkit";
import { GetUsersByClientAPI } from "@/service/api";

export const getUsersByClient = createAsyncThunk(
    "clientUsers/getByClient",
    async (clientId, { rejectWithValue }) => {
        try {
            const res = await GetUsersByClientAPI(clientId);

            console.log("🔥 THUNK RESPONSE:", res);

            return res.data; // ✅ important
        } catch (err) {
            console.error("❌ THUNK ERROR:", err);
            return rejectWithValue(err.response?.data);
        }
    }
);