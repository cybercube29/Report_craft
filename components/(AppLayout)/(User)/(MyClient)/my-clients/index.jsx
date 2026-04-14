'use client'
import Pageheader from "@/shared/layouts-components/page-header/pageheader";
import MyClientList from "./MyClientList";

const MyClientsFC = () => {
    return (
        <>
            <Pageheader
                title="Dashboard"
                currentpage="My Clients"
                activepage="My Clients"
            />
            <MyClientList />
        </>
    )
}

export default MyClientsFC;
