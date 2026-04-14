"use client";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getControlDomains } from "@/shared/redux/allControlDomains/thunk";

export const useControlDomains = (pageSize = 2000) => {
    const dispatch = useDispatch();
    const { isLoading, isError, isLoaded, data } = useSelector((state) => state?.ControlDomains);

    const ControlDomainList = data?.data?.content || [];

    useEffect(() => {
        if (!isLoaded) {
            dispatch(getControlDomains(pageSize));
        }
    }, [dispatch, isLoaded, pageSize]);

    return {
        isLoading,
        isError,
        isLoaded,
        ControlDomainList,
    };
};