"use client";

import { Modal, Button } from "react-bootstrap";

const CoverageInfoModal = ({ show, onClose }) => {
    return (
        <Modal
            show={show}
            onHide={onClose}
            centered
            size="lg"
            backdrop="static"
            dialogClassName="modal-90w"
        >
            <Modal.Header closeButton>
                <Modal.Title>Coverage Levels Explained</Modal.Title>
            </Modal.Header>
            <Modal.Body className="bg-light">
                <p>
                    <b>None:</b> There is no coverage for this activity or not all quality
                    criteria have been fulfilled.
                </p>
                <hr />
                <p>
                    <b>Some:</b> You perform this activity across some portion of your
                    applications, to a certain extent, or review it on an ad-hoc basis,
                    while making sure that all quality criteria are fulfilled.
                </p>
                <hr />
                <p>
                    <b>Half:</b> You perform this activity across half of your
                    applications, to a larger extent or review it at regular times (though
                    not very often), while making sure that all quality criteria are
                    fulfilled.
                </p>
                <hr />
                <p>
                    <b>Most/All:</b> You perform this activity across most / all of your
                    applications, to a full extent or review it at regular times at most
                    once a year, while making sure that all quality criteria are fulfilled.
                </p>
            </Modal.Body>
            <Modal.Footer>
                <Button variant="secondary" onClick={onClose}>
                    Close
                </Button>
            </Modal.Footer>
        </Modal>
    );
};

export default CoverageInfoModal;
