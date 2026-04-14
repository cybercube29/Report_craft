import { Col, Row } from "react-bootstrap";
import SpkButton from "@/shared/@spk-reusable-components/reusable-uielements/spk-button";

export default function FormActions({ onReset, onSubmit }) {
  return (
    <div className="d-flex justify-content-end">
      <Row>
        <Col lg={3}>
          <div className="d-flex gap-2">
            <SpkButton Buttonvariant="info" onClick={onReset}>
              Reset
            </SpkButton>
            <SpkButton Buttonvariant="primary" onClick={onSubmit}>
              Submit
            </SpkButton>
          </div>
        </Col>
      </Row>
    </div>
  );
}
