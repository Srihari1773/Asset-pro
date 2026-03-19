import React from 'react';
import { Toast, ToastContainer, Row, Col } from 'react-bootstrap';
import toastSuccess from '../../assets/images/toastSuccess.png'; 
import toastError from '../../assets/images/toastSuccess.png'; 
import toastWarning from '../../assets/images/toastSuccess.png'; 

const ToastMessage = ({ open, type = "success", heading, message, onClose }) => {
  const icons = {
    success: toastSuccess,
    error: toastError,
    warning: toastWarning,
  };

  const colors = {
    success: '#00B998',
    error: '#D32F2F',
    warning: '#FFA000',
  };

  return (
    <>
    {open && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          zIndex: 1300,
        }} />
      )}
      <ToastContainer position="top-end" className="p-3" style={{ zIndex: 1400 }}>
        <Toast show={open} onClose={onClose} delay={3000} autohide  style={{ borderLeft: `5px solid ${colors[type]}` }}>
          <Toast.Header closeButton={true}>
            <img src={icons[type]} className="rounded me-2" alt={`${type} icon`} style={{ width: 40, height: 40 }} />
            <strong className="me-auto fs-6" style={{ color: colors[type] }}>{heading}</strong>
          </Toast.Header>
          <Toast.Body>{message}</Toast.Body>
        </Toast>
      </ToastContainer>
    </>
  );
};

export default ToastMessage;
