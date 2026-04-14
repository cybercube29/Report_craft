import { createAsyncThunk } from "@reduxjs/toolkit";
import { GetUserByClientAPI } from "@/service/api"; // path check

export const getAllUsersByClient = createAsyncThunk(
    "users/getByClient",
    async (clientId) => {
        console.log("🔥 CLIENT ID:", clientId);

        const res = await GetUserByClientAPI(clientId);

        console.log("🔥 All Users API:", res);
        console.log("🔥 All Users DATA:", res?.data);

        return res?.data?.data;
    }
);