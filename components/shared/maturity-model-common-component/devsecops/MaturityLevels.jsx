import { Modal, Button } from "react-bootstrap";

export const MaturityLevels = {
    0: { title: "Level 0", meaning: "No standardized coverage" },
    1: { title: "Level 1", meaning: "Initial/Ad-hoc practices" },
    2: { title: "Level 2", meaning: "Defined but inconsistent" },
    3: { title: "Level 3", meaning: "Managed and structured" },
    4: { title: "Level 4", meaning: "Implemented and monitored" },
    5: { title: "Level 5", meaning: "Optimized and continuously improved" },
};

const MaturityLevelsModal = ({ show, onHide }) => {
    return (
        <Modal
            show={show}
            onHide={onHide}
            centered
            size="lg"
            backdrop="static"
        >
            <Modal.Header closeButton>
                <Modal.Title>Coverage Levels Explained</Modal.Title>
            </Modal.Header>
            <Modal.Body className="bg-light">
                {Object.values(MaturityLevels).map(({ title, meaning }, idx) => (
                    <p key={idx}>
                        <b>{title}:</b> {meaning}
                    </p>
                ))}
            </Modal.Body>
            <Modal.Footer>
                <Button variant="secondary" onClick={onHide}>
                    Close
                </Button>
            </Modal.Footer>
        </Modal>
    );
};

export default MaturityLevelsModal;
