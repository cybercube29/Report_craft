import CreateUserFC from '@/components/(AppLayout)/(ClientAdmin)/(ManageUser)/manage-user/create';
import Seo from '@/shared/layouts-components/seo/seo';

const CreateUser = () => {
    return (
        <>
            <Seo title="Create User" />
            <CreateUserFC />
        </>
    )
}

export default CreateUser;
