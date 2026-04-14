
import ManageUserFC from '@/components/(AppLayout)/(ClientAdmin)/(ManageUser)/manage-user';
import Seo from '@/shared/layouts-components/seo/seo';

const ManageUser = () => {
    return (
        <>
            <Seo title="Manage User" />
            <ManageUserFC />
        </>
    )
}

export default ManageUser;
