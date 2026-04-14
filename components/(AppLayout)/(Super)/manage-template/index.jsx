"use client"

import Pageheader from '@/shared/layouts-components/page-header/pageheader'
import ManageTemplateList from './ManageTemplateList'

const ManageTemplateFC = () => {


    return (
        <>
            <Pageheader
                title="Reporting Engine"
                currentpage="Manage Template"
                activepage="Manage Template"
            />
            <ManageTemplateList />

        </>
    )
}

export default ManageTemplateFC
