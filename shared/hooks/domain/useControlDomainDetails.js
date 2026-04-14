"use client";
import { getControlDomainDetails } from "@/shared/redux/controlDomainDetails/thunk";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

export const useControlDomainDetails = (id) => {
    const dispatch = useDispatch();
    const { isLoading, isError, isLoaded, data } = useSelector((state) => state?.ControlDomainDetails);
    const details = data?.data

    useEffect(() => {
        if (id && (!isLoaded || !details || String(id) !== String(details?.id))) {
            dispatch(getControlDomainDetails(id));
        }
    }, [dispatch, id, isLoaded]);

    return {
        isLoading,
        isError,
        isLoaded,
        details
    };
};