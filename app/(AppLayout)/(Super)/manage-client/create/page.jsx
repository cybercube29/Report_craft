

import CreateClientFC from '@/components/(AppLayout)/(Super)/manage-client/create';
import Seo from '@/shared/layouts-components/seo/seo';

const CreateClient = () => {
    return (
        <>
            <Seo title="Create Client" />
            <CreateClientFC />
        </>
    )
}

export default CreateClient;
