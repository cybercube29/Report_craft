"use client"

import Pageheader from '@/shared/layouts-components/page-header/pageheader';
import { Row } from 'react-bootstrap';
import ClientCardItems from './ClientCardItems';
import AddNewClientForm from './AddNewClientForm';
import { useState } from 'react';

export default function ManageClientsComponent() {

    const data = [
        {
            id: 1,
            companyName: "Tech Solutions Inc.",
            contactPerson: "John Carter",
            email: "john.carter@techsolutions.com",
            location: "New York, USA",
            imgSrc: "https://randomuser.me/api/portraits/men/32.jpg",
            compliances: ["PCI DSS", "ISO 27001", "SOC 2"],
        },
        {
            id: 2,
            companyName: "Infratech PVT LTD",
            contactPerson: "Sophia Lee",
            email: "sophia.lee@infratech.com",
            location: "Berlin, Germany",
            imgSrc: "https://randomuser.me/api/portraits/women/44.jpg",
            compliances: ["GDPR", "ISO 27001"],
        },
        {
            id: 3,
            companyName: "G Technical Solutions",
            contactPerson: "Michael Brown",
            email: "michael.brown@gtech.com",
            location: "London, UK",
            imgSrc: "https://randomuser.me/api/portraits/men/65.jpg",
            compliances: ["PCI DSS", "SOC 2"],
        },
        {
            id: 4,
            companyName: "InnovateZ Solutions",
            contactPerson: "Olivia Smith",
            email: "olivia.smith@innovatez.com",
            location: "Mumbai, India",
            imgSrc: "https://randomuser.me/api/portraits/women/22.jpg",
            compliances: ["HIPAA", "GDPR"],
        },
        {
            id: 5,
            companyName: "DataShield Systems",
            contactPerson: "David Johnson",
            email: "david.johnson@datashield.com",
            location: "Toronto, Canada",
            imgSrc: "https://randomuser.me/api/portraits/men/85.jpg",
            compliances: ["SOC 2", "ISO 27001"],
        },
    ];

    // Add new client
    const [addNewClient, setAddNewClient] = useState(false);
    const toggleAaddNewClient = () => {
        setAddNewClient(!addNewClient);
    }

    return (
        <>
            {addNewClient ? <AddNewClientForm toggleAaddNewClient={toggleAaddNewClient} /> :
                <>
                    <Pageheader title="Xzlenz" currentpage="Manage Clients" activepage="Manage Clients" addNewDataHandler={toggleAaddNewClient} />
                    <Row>
                        <ClientCardItems data={data} />
                    </Row>
                </>
            }

        </>
    )
}
