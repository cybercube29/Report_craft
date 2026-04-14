"use client"


import MyClientsFC from '@/components/(AppLayout)/(User)/(MyClient)/my-clients';
import Seo from '@/shared/layouts-components/seo/seo';

const MyClients = () => {
    return (
        <>
            <Seo title="My Clients" />
            <MyClientsFC />
        </>
    )
}

export default MyClients;
