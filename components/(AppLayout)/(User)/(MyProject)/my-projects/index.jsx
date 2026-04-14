'use client'
import Pageheader from "@/shared/layouts-components/page-header/pageheader";
import MyProjectList from "./MyProjectList";

const MyProjectFC = () => {
    return (
        <>
            <Pageheader
                title="Dashboard"
                currentpage="My Project"
                activepage="My Project"
            />
            <MyProjectList />
        </>
    )
}

export default MyProjectFC;
