"use client"

import CreateProjectFC from '@/components/(AppLayout)/(User)/(MyProject)/my-projects/create';
import Seo from '@/shared/layouts-components/seo/seo';

const CreateProject = () => {
    return (
        <>
            <Seo title="Create Project" />
            <CreateProjectFC />
        </>
    )
}

export default CreateProject;
