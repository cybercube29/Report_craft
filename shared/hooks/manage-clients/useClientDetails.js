"use client";
import { getClientDetails } from "@/shared/redux/getClientDetails/thunk";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

export const useClientDetails = (client) => {

    const dispatch = useDispatch();

    const { isLoading, isError, isLoaded, data } = useSelector((state) => state.ClientDetails);
    const clientDetails = data?.data;

    useEffect(() => {
        if (client && (!isLoaded || !clientDetails || String(client) !== String(clientDetails?.id))) {
            dispatch(getClientDetails(client));
        }
    }, [dispatch, client, isLoaded]);

    return {
        isLoading,
        isError,
        isLoaded,
        clientDetails,
    };
};