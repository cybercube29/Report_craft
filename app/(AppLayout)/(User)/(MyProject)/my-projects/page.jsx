"use client"

import MyProjectFC from '@/components/(AppLayout)/(User)/(MyProject)/my-projects';
import Seo from '@/shared/layouts-components/seo/seo';

const MyProject = () => {
    return (
        <>
            <Seo title="My Project" />
            <MyProjectFC />
        </>
    )
}

export default MyProject;
