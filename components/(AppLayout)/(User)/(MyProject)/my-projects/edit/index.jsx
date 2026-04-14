'use client'

import Pageheader from "@/shared/layouts-components/page-header/pageheader";
import WebApplicationTemplate from "../view/web-application";

const EditTemplateFC = () => {

    return (
        <>
            <Pageheader
                title="Dashboard"
                currentpage="Edit Project"
                activepage="My Projects"
            />
            <WebApplicationTemplate />
            {/* <WebAppComponent /> */}
        </>
    );
};

export default EditTemplateFC;