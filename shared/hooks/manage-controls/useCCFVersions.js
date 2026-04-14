"use client";
import { getCCFVersions } from "@/shared/redux/ccfVersions/thunk";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

export const useCCFVersions = () => {

    const dispatch = useDispatch();

    const { isLoading, isError, isLoaded, data } = useSelector((state) => state.CCFVersions);
    const ccfVersions = data?.data?.content;

    useEffect(() => {
        if (!isLoaded) {
            dispatch(getCCFVersions());
        }
    }, [dispatch, isLoaded]);

    return {
        isLoading,
        isError,
        isLoaded,
        ccfVersions,
    };
};