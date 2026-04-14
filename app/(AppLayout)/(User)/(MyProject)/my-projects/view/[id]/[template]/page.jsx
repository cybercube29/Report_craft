"use client"


import ViewTemplateFC from '@/components/(AppLayout)/(User)/(MyProject)/my-projects/view/ViewTemplateFC';
import Seo from '@/shared/layouts-components/seo/seo';


const ViewTemplate = () => {


    return (
        <>
            <Seo title="View Project" />
            <ViewTemplateFC />
        </>
    )
}

export default ViewTemplate;