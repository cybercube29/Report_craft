import { createAsyncThunk } from "@reduxjs/toolkit";
import {
    GetAllClientDepartmentAPI,
    DeleteDepartmentAPI,
    UpdateDepartmentAPI,
} from "@/service/api";

// ✅ GET
export const getAllClientDepartments = createAsyncThunk(
    "department/getAll",
    async () => {
        const res = await GetAllClientDepartmentAPI();
        return res.data;
    }
);

// ✅ DELETE
export const deleteDepartmentById = createAsyncThunk(
    "department/delete",
    async (id) => {
        const res = await DeleteDepartmentAPI(id);
        return { id, data: res.data };
    }
);

// ✅ UPDATE (IMPORTANT 🔥 only departmentName)
export const updateDepartmentById = createAsyncThunk(
    "department/update",
    async ({ id, payload }) => {
        const res = await UpdateDepartmentAPI(id, payload);
        return { id, data: res.data, payload };
    }
);