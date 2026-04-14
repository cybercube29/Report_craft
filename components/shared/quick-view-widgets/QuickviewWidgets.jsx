import { Fragment } from "react";
import { Card } from "react-bootstrap";

const QuickviewWidgets = ({
  cardClass = "",
  bodyClass = "",
  color,
  svgIcon,
  title,
  value,
}) => {
  return (
    <Fragment>
      <Card className={`custom-card ${cardClass}`}>
        <Card.Body className={bodyClass}>
          <div>
            <div className="d-flex justify-content-between align-items-center">
              <div
                className={`border border-${color} border-opacity-10 bg-${color}-transparent rounded-pill`}
                style={{ padding: ".3rem" }}
              >
                <span
                  className={`avatar avatar-sm avatar-rounded bg-${color} svg-white fs-6`}
                >
                  {svgIcon}
                </span>
              </div>
              <div>
                <p className="flex-fill fs-13 mb-0">{title}</p>
                <h4 className="mb-0 d-flex justify-content-end">{value}</h4>
              </div>
            </div>
          </div>
        </Card.Body>
      </Card>
    </Fragment>
  );
};

export default QuickviewWidgets;
