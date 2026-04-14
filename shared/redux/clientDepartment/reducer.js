import { createSlice } from "@reduxjs/toolkit";
import {
    getAllClientDepartments,
    deleteDepartmentById,
    updateDepartmentById,
} from "./thunk";

const ClientDepartment = createSlice({
    name: "clientDepartment",
    initialState: {
        isLoading: false,
        isError: false,
        isLoaded: false,
        data: [],
    },
    reducers: {},
    extraReducers: (builder) => {
        // ================= GET =================
        builder.addCase(getAllClientDepartments.pending, (state) => {
            state.isLoading = true;
        });

        builder.addCase(getAllClientDepartments.fulfilled, (state, action) => {
            state.isLoading = false;
            state.data = action.payload?.data || [];
            state.isLoaded = true;
        });

        builder.addCase(getAllClientDepartments.rejected, (state) => {
            state.isLoading = false;
            state.isError = true;
        });

        // ================= DELETE =================
        builder.addCase(deleteDepartmentById.fulfilled, (state, action) => {
            state.data = state.data.filter(
                (item) => item.id !== action.payload.id
            );
        });

        // ================= UPDATE =================
        builder.addCase(updateDepartmentById.fulfilled, (state, action) => {
            state.data = state.data.map((item) =>
                item.id === action.payload.id
                    ? {
                        ...item,
                        departmentName: action.payload.payload.departmentName,
                    }
                    : item
            );
        });
    },
});

export default ClientDepartment.reducer;