import { createAsyncThunk } from "@reduxjs/toolkit";
import { GetProjectByIdAPI } from "@/service/api";

export const getProjectById = createAsyncThunk(
    "reportProject/getById",
    async (id, { rejectWithValue }) => {
        try {
            console.log("🔥 REPORT PROJECT API CALL:", id);

            const res = await GetProjectByIdAPI(id);

            console.log("🔥 REPORT PROJECT RESPONSE:", res);

            return res?.data?.data; // ✅ CLEAN OBJECT
        } catch (err) {
            return rejectWithValue(
                err?.response?.data || "Failed to fetch project"
            );
        }
    }
);