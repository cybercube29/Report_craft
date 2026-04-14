"use client"

import ReactTable from "@/components/shared/react-table/ReactTable"
import { getUserColumns } from "./ClientUserColumnHelper"
import { useDispatch, useSelector } from "react-redux"
import { useUserInfo } from "@/shared/hooks/userInfo/useUserInfo"
import { getUsersByClient } from "@/shared/redux/clientUserList/thunk"
import { useEffect } from "react"


const ClientUserList = () => {

    const dispatch = useDispatch();

    const { clientId, isLoading: userLoading } = useUserInfo(); // 🔥 DYNAMIC

    const { data = [], isLoading, isLoaded } = useSelector(
        (state) => state.ClientUserList
    );

    useEffect(() => {
        if (!clientId || isLoaded) return; // ✅ already loaded → API skip

        dispatch(getUsersByClient(clientId));
    }, [clientId, dispatch, isLoaded]);

    const columns = getUserColumns()

    return (
        <ReactTable
            title="User List"
            data={data}
            columns={columns}
            itemPerPage={10}
        />
    )
}

export default ClientUserList
