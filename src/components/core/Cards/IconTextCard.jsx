import React from 'react';
import { Card } from 'react-bootstrap';

const IconTextCard = ({ icon, text, className }) => {
  return (
    <Card
      className={`text-start ${className}`}
      style={{
        border: '1px solid #ccc',  // Gray border
        boxShadow: '2px 2px 10px rgba(0, 0, 0, 0.1)',  // Subtle shadow
        marginBottom: '1rem',
        padding: '1rem',
        minHeight: '150px',  // Adjust based on preference
      }}
    >
      <Card.Body className="d-flex flex-column align-items-start">
        <div className="icon-container mb-3">{icon}</div>
        <Card.Text className="text-muted">{text}</Card.Text>
      </Card.Body>
    </Card>
  );
};

export default IconTextCard;
