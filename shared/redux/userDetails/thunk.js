import { UserDetailsAPI } from "@/service/api";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const getUserDetails = createAsyncThunk('getUserDetails', async () => {
    const response = await UserDetailsAPI();
    // console.log("User Details API response:", response);
    return response.data;
});
