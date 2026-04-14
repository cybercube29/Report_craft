import { createAsyncThunk } from "@reduxjs/toolkit";
import { GetClientsOverviewAPI } from "@/service/api";

export const getClientsOverview = createAsyncThunk(
    "clients/getOverview",
    async () => {
        console.log("🔥 CLIENT OVERVIEW API CALL");

        const res = await GetClientsOverviewAPI();

        console.log("🔥 CLIENT OVERVIEW RESPONSE:", res);

        return res.data; // ✅ ONLY DATA
    }
);