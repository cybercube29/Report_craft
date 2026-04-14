"use client";

import Pageheader from "@/shared/layouts-components/page-header/pageheader";
import ManageClientList from "./ManageClientList";

export default function ManageClientFC() {

    return (
        <>
            <Pageheader
                title="Dashboard"
                currentpage="Manage Client"
                activepage="Manage Client"
            />

            <ManageClientList />
        </>
    );
}
