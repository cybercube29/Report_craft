

import CreateTemplateFormFC from '@/components/(AppLayout)/(Super)/manage-template/create';
import Seo from '@/shared/layouts-components/seo/seo';

const CreateTemplate = () => {
    return (
        <>
            <Seo title="Create Template" />
            <CreateTemplateFormFC />
        </>
    )
}

export default CreateTemplate;
