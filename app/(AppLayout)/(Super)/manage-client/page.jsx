

import ManageClientFC from '@/components/(AppLayout)/(Super)/manage-client';
import Seo from '@/shared/layouts-components/seo/seo';

const ManageClient = () => {
    return (
        <>
            <Seo title="Manage Client" />
            <ManageClientFC />
        </>
    )
}

export default ManageClient;
