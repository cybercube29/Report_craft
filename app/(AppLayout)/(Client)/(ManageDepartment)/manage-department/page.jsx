import ManageDepartmentFC from '@/components/(AppLayout)/(ClientAdmin)/(ManageDepartment)/manage-department';
import Seo from '@/shared/layouts-components/seo/seo';

const ManageDepartment = () => {
    return (
        <>
            <Seo title="Manage Department" />
            <ManageDepartmentFC />
        </>
    )
}

export default ManageDepartment;
