import React from "react";
import { Modal } from "react-bootstrap"; 

const CustomModal = ({
  open,
  onClose,
  width = "sm",
  title,
  actions,
  children,
}) => {
  const handleClose = () => onClose();

  return (
    <Modal
      show={open}
      onHide={handleClose}
      size={width}
      aria-labelledby="contained-modal-title-vcenter"
    >
      {title && (
        <>
          <Modal.Header closeButton className="p-2 px-4">
            <Modal.Title id="contained-modal-title-vcenter" className="h5">
              {title}
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {children}
          </Modal.Body>
          {actions && (
            <Modal.Footer>
              {actions}
            </Modal.Footer>
          )}
        </>
      )}
      {!title && (
        <>
          <Modal.Body>
            {children}
          </Modal.Body>
          {actions && (
            <Modal.Footer>
              {actions}
            </Modal.Footer>
          )}
        </>
      )}
    </Modal>
  );
};

export default CustomModal;
