"use client";

import React, { useState } from "react";
import { Modal, Button, Spinner } from "react-bootstrap";
import toast from "react-hot-toast";

const DeleteConfirmModal = ({
    show,
    onClose,
    deleteFn,   // 🔥 already safe function
    itemId,
    itemName = "",
    title = "Delete",
    message = "Are you sure you want to delete",
    onSuccess,
}) => {
    const [isLoading, setIsLoading] = useState(false);

    const handleConfirmDelete = async () => {
        if (!deleteFn || !itemId) return;

        setIsLoading(true);

        try {
            await deleteFn(itemId);

            onSuccess?.();   // 🔥 VERY IMPORTANT
            onClose();

        } catch (err) {
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Modal show={show} onHide={onClose} centered>
            <Modal.Header closeButton>
                <Modal.Title>{title}</Modal.Title>
            </Modal.Header>

            <Modal.Body>
                {message}{" "}
                <strong className="text-danger">{itemName}</strong>?
            </Modal.Body>

            <Modal.Footer>
                <Button variant="light" onClick={onClose} disabled={isLoading}>
                    Cancel
                </Button>

                <Button variant="danger" onClick={handleConfirmDelete} disabled={isLoading}>
                    {isLoading ? (
                        <>
                            <Spinner size="sm" /> Deleting...
                        </>
                    ) : (
                        "Delete"
                    )}
                </Button>
            </Modal.Footer>
        </Modal>
    );
};

export default DeleteConfirmModal;