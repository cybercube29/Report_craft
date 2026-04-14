'use client'
import React, { useState } from 'react'
import SupportList from './SupportList';
import SupportDashboard from './SupportDashboard';

const SupportComponent = () => {
    const [allSupport, setAllSupport] = useState(false);

    const toggle = () => {
        setAllSupport(!allSupport);
    };
    const SupportData = [
        { id: 1, title: "Open Tickets", value: 15 },
        { id: 2, title: "Closed Tickets", value: 13 },
        { id: 3, title: "In Progress Tickets", value: 17 },
        { id: 4, title: "Total Tickets", value: 45 },
    ];

    return allSupport ? (
        <SupportList handler={toggle} SupportData={SupportData} />
    ) : (
        <SupportDashboard handler={toggle} SupportData={SupportData} />
    );
}

export default SupportComponent