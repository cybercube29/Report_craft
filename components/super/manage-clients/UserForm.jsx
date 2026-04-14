import { Col, Form, InputGroup, Row } from "react-bootstrap";
import SpkMultiselect from "@/shared/@spk-reusable-components/reusable-plugins/spk-multiselect";

export default function UserForm({ user, onChange, roleOptions }) {
  return (
    <Row>
      <Col lg={3}>
        <div className="mb-3">
          <Form.Label htmlFor="firstName">First Name</Form.Label>
          <InputGroup>
            <InputGroup.Text><i className="ri-user-line"></i></InputGroup.Text>
            <Form.Control
              id="firstName"
              type="text"
              placeholder="Enter first name"
              value={user.firstName}
              onChange={(e) => onChange("user", "firstName", e.target.value)}
            />
          </InputGroup>
        </div>
      </Col>

      <Col lg={3}>
        <div className="mb-3">
          <Form.Label htmlFor="lastName">Last Name</Form.Label>
          <InputGroup>
            <InputGroup.Text><i className="ri-user-line"></i></InputGroup.Text>
            <Form.Control
              id="lastName"
              type="text"
              placeholder="Enter last name"
              value={user.lastName}
              onChange={(e) => onChange("user", "lastName", e.target.value)}
            />
          </InputGroup>
        </div>
      </Col>

      <Col lg={3}>
        <div className="mb-3">
          <Form.Label htmlFor="designation">Designation</Form.Label>
          <InputGroup>
            <InputGroup.Text><i className="ri-briefcase-line"></i></InputGroup.Text>
            <Form.Control
              id="designation"
              type="text"
              placeholder="Enter designation"
              value={user.designation}
              onChange={(e) => onChange("user", "designation", e.target.value)}
            />
          </InputGroup>
        </div>
      </Col>

      <Col lg={3}>
        <div className="mb-3">
          <Form.Label htmlFor="userEmail">Email</Form.Label>
          <InputGroup>
            <InputGroup.Text><i className="ri-mail-line"></i></InputGroup.Text>
            <Form.Control
              id="userEmail"
              type="email"
              placeholder="Enter user email"
              value={user.email}
              onChange={(e) => onChange("user", "email", e.target.value)}
            />
          </InputGroup>
        </div>
      </Col>

      <Col lg={3}>
        <div className="mb-3">
          <Form.Label htmlFor="userContact">Contact Number</Form.Label>
          <InputGroup>
            <InputGroup.Text><i className="ri-phone-line"></i></InputGroup.Text>
            <Form.Control
              id="userContact"
              type="text"
              placeholder="Enter phone number"
              value={user.contactNumber}
              onChange={(e) => onChange("user", "contactNumber", e.target.value)}
            />
          </InputGroup>
        </div>
      </Col>

      <Col lg={3}>
        <div className="mb-3">
          <Form.Label htmlFor="password">Password</Form.Label>
          <InputGroup>
            <InputGroup.Text><i className="ri-lock-line"></i></InputGroup.Text>
            <Form.Control
              id="password"
              type="password"
              placeholder="Enter password"
              value={user.password}
              onChange={(e) => onChange("user", "password", e.target.value)}
            />
          </InputGroup>
        </div>
      </Col>

      <Col lg={6}>
        <div className="mb-3">
          <Form.Label htmlFor="roles">Roles</Form.Label>
          <SpkMultiselect
            id="roles"
            multi
            options={roleOptions}
            mainClass="default basic-multi-select custom-multi"
            values={user.roles}
            onChange={(roles) => onChange("user", "roles", roles)}
            placeholder="Select roles"
          />
        </div>
      </Col>
    </Row>
  );
}
