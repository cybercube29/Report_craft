
import CreateClientCustomerFC from '@/components/(AppLayout)/(ClientAdmin)/(ManageCustomer)/manage-customer/create';
import Seo from '@/shared/layouts-components/seo/seo';

const CreateClientCustomer = () => {
    return (
        <>
            <Seo title="Create Customer" />
            <CreateClientCustomerFC />
        </>
    )
}

export default CreateClientCustomer;
