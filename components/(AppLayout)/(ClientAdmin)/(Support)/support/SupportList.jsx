import Pageheader from '@/shared/layouts-components/page-header/pageheader'
import { Row } from 'react-bootstrap'
import SupportOverviewWidgets from './SupportOverviewWidgets'
import AllSupportList from './AllSupportList'
import { paddingColumns } from '@/utils/cssmodifiler'

const SupportList = ({ SupportData, handler }) => {
    return (
        <>
            <Pageheader
                title="Dashboard"
                currentpage="Support List"
                activepage="Support List"
                handleAction={handler}
                actionTitle="Support Dashboard Overview"
            />
            <Row>
                <SupportOverviewWidgets data={SupportData} />
                <AllSupportList className={`${paddingColumns}`} />
            </Row>
        </>
    )
}

export default SupportList