import { createAsyncThunk } from "@reduxjs/toolkit";
import { GetAllCustomersAPI } from "@/service/api";

export const getAllCustomers = createAsyncThunk(
    "customers/getAll",
    async () => {
        const res = await GetAllCustomersAPI();
        return res.data;
    }
);