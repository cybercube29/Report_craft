"use client"


import ViewProjectFC from '@/components/(AppLayout)/(User)/(MyProject)/my-projects/view';
import Seo from '@/shared/layouts-components/seo/seo';


const ViewProject = () => {


    return (
        <>
            <Seo title="View Project" />
            <ViewProjectFC />

        </>
    )
}

export default ViewProject;