'use client'
import Pageheader from "@/shared/layouts-components/page-header/pageheader";
import ManageCustomerList from "./ManageCustomerList";

const ManageCustomerFC = () => {
    return (
        <>
            <Pageheader
                title="Dashboard"
                currentpage="Manage Customer"
                activepage="Manage Customer"
            />
            <div className="p-2">
                <ManageCustomerList />
            </div>
        </>
    )
}

export default ManageCustomerFC;
