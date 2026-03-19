import React from 'react';
import { Card, Row, Col } from 'react-bootstrap';

const StatCard = ({ statsData }) => {
  return (
    <Row className="mt-4" xs={2} sm={3} md={4} lg={5}>
      {statsData.map((stat, index) => (
        <Col key={index} className="mb-3">
          <Card className="h-100 shadow-sm border-1">
            <Card.Body className="d-flex flex-column justify-content-between align-items-center p-3 py-2">
              <div className="d-flex justify-content-between align-items-center w-100">
                <div className="icon-container" style={{ fontSize: '2rem', color: '#999999' }}>
                  {stat.icon}
                </div>
                <div className="text-black" style={{ fontSize: '2rem'}}>
                  {stat.count}
                </div>
              </div>
              <Card.Title className="text-start mt-3 w-100" style={{ fontSize: '1.1rem' }}>
                {stat.title}
              </Card.Title>
            </Card.Body>
          </Card>
        </Col>
      ))}
    </Row>
  );
};

export default StatCard;
