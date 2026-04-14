import ManageCustomerFC from '@/components/(AppLayout)/(ClientAdmin)/(ManageCustomer)/manage-customer';
import Seo from '@/shared/layouts-components/seo/seo';

const ManageCustomer = () => {
    return (
        <>
            <Seo title="Manage Customer" />
            <ManageCustomerFC />
        </>
    )
}

export default ManageCustomer;
