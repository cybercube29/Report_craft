"use client";

import Pageheader from "@/shared/layouts-components/page-header/pageheader";
import ManageUserList from "./ManageUserList";

export default function ManageUserFC() {

    return (
        <>
            <Pageheader
                title="Dashboard"
                currentpage="Manage User"
                activepage="Manage User"
            />
            <div className="p-2">
                <ManageUserList />
            </div>

        </>
    );
}
