
import { createAsyncThunk } from "@reduxjs/toolkit";
import { GetAllProjectsAPI } from "@/service/api";

export const getAllProjects = createAsyncThunk(
    "Projects/getAll",
    async (_, { rejectWithValue }) => {
        try {
            const res = await GetAllProjectsAPI();

            console.log("🔥 REPORT PROJECTS API:", res);

            // 🔥 CLEAN DATA RETURN (important)
            return res?.data?.data;
        } catch (err) {
            return rejectWithValue(
                err?.response?.data || "Failed to fetch projects"
            );
        }
    }
);