'use client'

import Pageheader from "@/shared/layouts-components/page-header/pageheader";
import ManageDepartmentList from "./ManageDepartmentList";

const ManageDepartmentFC = () => {
    return (
        <>
            <Pageheader
                title="Dashboard"
                currentpage="Manage Department"
                activepage="Manage Department"
            />
            <div className="p-2">
                <ManageDepartmentList />
            </div>
        </>
    )
}

export default ManageDepartmentFC;
