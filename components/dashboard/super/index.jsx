"use client";
import ClientListTable from "./ClientListTable";
import TemplateList from "./TemplateList";

const SuperDashboard = () => {
    return (
        <div className="p-2">
            <ClientListTable />
            <TemplateList />
        </div>
    );
};

export default SuperDashboard;
