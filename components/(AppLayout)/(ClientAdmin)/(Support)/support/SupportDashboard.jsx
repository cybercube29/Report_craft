import Pageheader from '@/shared/layouts-components/page-header/pageheader'
import { Row } from 'react-bootstrap'
import SupportOverviewWidgets from './SupportOverviewWidgets'
import SupportStatusGraph from './SupportStatusGraph'
import SupportUsersGraph from './SupportUsersGraph'

const SupportDashboard = ({ SupportData, handler }) => {
    return (
        <>
            <Pageheader
                title="Dashboard"
                currentpage="Support Overview"
                activepage="Support Overview"
                handleAction={handler}
                actionTitle="Support List"
            />
            <Row>
                <SupportOverviewWidgets data={SupportData} />
                <SupportStatusGraph />
                <SupportUsersGraph />
            </Row>
        </>
    )
}

export default SupportDashboard