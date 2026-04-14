'use client'

import Pageheader from "@/shared/layouts-components/page-header/pageheader";
import WebApplicationTemplate from "./web-application";

const ViewTemplateFC = () => {

    return (
        <>
            <Pageheader
                title="Dashboard"
                currentpage="My Projects"
                activepage="My Projects"
            />
            <WebApplicationTemplate />
        </>
    );
};

export default ViewTemplateFC;