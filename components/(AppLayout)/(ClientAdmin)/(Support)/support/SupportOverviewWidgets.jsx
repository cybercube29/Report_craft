import QuickviewWidgets from "@/components/shared/quick-view-widgets/QuickviewWidgets";
import { paddingColumns } from "@/utils/cssmodifiler";
import { Col } from "react-bootstrap";


const SupportOverviewWidgets = ({ data }) => {
    const getStyleByStatus = (title) => {
        switch (title) {

            case "Closed Tickets":
                return {
                    borderColorClass: "success",
                    color: "success",
                    icon: <i className="ri-checkbox-circle-line"></i>,
                };

            case "Open Tickets":
                return {
                    borderColorClass: "danger",
                    color: "danger",
                    icon: <i className="ri-todo-line"></i>,
                };

            case "In Progress Tickets":
                return {
                    borderColorClass: "warning",
                    color: "warning",
                    icon: <i className="ri-file-list-line"></i>,
                };

            case "Total Tickets":
                return {
                    borderColorClass: "primary",
                    color: "primary",
                    icon: <i className="ri-file-list-3-line"></i>,
                };

            default:
                return {
                    borderColorClass: "primary1",
                    color: "primary1",
                    icon: <i className="ri-information-line"></i>,
                };
        }
    };

    return (
        <>
            {data.map((item) => {
                const style = getStyleByStatus(item.title);
                return (
                    <Col lg={3} className={`${paddingColumns}`} key={item.id}>
                        <QuickviewWidgets
                            cardClass="crm-card"
                            color={style.borderColorClass}
                            color1={style.color}
                            title={item.title}
                            value={item.value}
                            svgIcon={style.icon}
                        />
                    </Col>
                );
            })}
        </>
    );
};

export default SupportOverviewWidgets;
