"use client";
import { getClientList } from "@/shared/redux/clientList/thunk";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

export const useClientList = (pageSize = 2000) => {

    const dispatch = useDispatch();

    const { isLoading, isError, isLoaded, data } = useSelector((state) => state.ClientList);
    const clientsData = data?.data?.content;

    useEffect(() => {
        if (!isLoaded) {
            dispatch(getClientList(pageSize));
        }
    }, [dispatch, isLoaded, pageSize]);

    return {
        isLoading,
        isError,
        isLoaded,
        clientsData,
    };
};