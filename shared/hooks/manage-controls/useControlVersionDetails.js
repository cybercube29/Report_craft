"use client";
import { getCCFVersionDetails } from "@/shared/redux/controlVersionDetails/thunk";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

export const useControlVersionDetails = (controlVersionId) => {

    const dispatch = useDispatch();

    const { isLoading, isError, isLoaded, data } = useSelector((state) => state?.ControlVersionDetails);
    const controlVersionDetails = data?.data;

    useEffect(() => {
        if (!isLoaded) {
            dispatch(getCCFVersionDetails(controlVersionId));
        }
    }, [dispatch, isLoaded]);

    return {
        isLoading,
        isError,
        isLoaded,
        controlVersionDetails,
    };
};