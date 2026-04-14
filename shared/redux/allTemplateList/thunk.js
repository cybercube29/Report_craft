import { createAsyncThunk } from "@reduxjs/toolkit";
import { GetAllReportTemplatesAPI } from "@/service/api";

export const getAllTemplates = createAsyncThunk(
    "templates/getAll",
    async (_, { rejectWithValue }) => {
        try {
            const res = await GetAllReportTemplatesAPI();
            return res.data;
        } catch (err) {
            return rejectWithValue(err?.response?.data || "Failed to fetch templates");
        }
    }
);