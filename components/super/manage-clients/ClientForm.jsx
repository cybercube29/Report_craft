import { Col, Form, InputGroup, Row } from "react-bootstrap";

export default function ClientForm({ client, onChange }) {
  return (
    <Row>
      <Col lg={3}>
        <div className="mb-3">
          <Form.Label htmlFor="companyName">Company Name</Form.Label>
          <InputGroup>
            <InputGroup.Text><i className="ri-building-line"></i></InputGroup.Text>
            <Form.Control
              id="companyName"
              type="text"
              placeholder="Enter company name"
              value={client.companyName}
              onChange={(e) => onChange("client", "companyName", e.target.value)}
            />
          </InputGroup>
        </div>
      </Col>

      <Col lg={3}>
        <div className="mb-3">
          <Form.Label htmlFor="companyEmail">Email</Form.Label>
          <InputGroup>
            <InputGroup.Text><i className="ri-mail-line"></i></InputGroup.Text>
            <Form.Control
              id="companyEmail"
              type="email"
              placeholder="Enter company email"
              value={client.email}
              onChange={(e) => onChange("client", "email", e.target.value)}
            />
          </InputGroup>
        </div>
      </Col>

      <Col lg={3}>
        <div className="mb-3">
          <Form.Label htmlFor="companyContact">Contact Number</Form.Label>
          <InputGroup>
            <InputGroup.Text><i className="ri-phone-line"></i></InputGroup.Text>
            <Form.Control
              id="companyContact"
              type="text"
              placeholder="Enter contact number"
              value={client.contactNumber}
              onChange={(e) => onChange("client", "contactNumber", e.target.value)}
            />
          </InputGroup>
        </div>
      </Col>

      <Col lg={3}>
        <div className="mb-3">
          <Form.Label htmlFor="companyUrl">Company URL</Form.Label>
          <InputGroup>
            <InputGroup.Text><i className="ri-global-line"></i></InputGroup.Text>
            <Form.Control
              id="companyUrl"
              type="text"
              placeholder="Enter website URL"
              value={client.companyUrl}
              onChange={(e) => onChange("client", "companyUrl", e.target.value)}
            />
          </InputGroup>
        </div>
      </Col>
    </Row>
  );
}
