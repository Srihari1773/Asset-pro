import React, { useState } from 'react';
import { Card, Dropdown, DropdownButton, ListGroup } from 'react-bootstrap';
import { demoClassesData } from '../../data/coursesData';

export default function DemoClassList() {
  const [selectedClass, setSelectedClass] = useState(demoClassesData[0]); // Default to the first class

  const handleSelect = (className) => {
    const selected = demoClassesData.find(
      (classItem) => classItem.className === className
    );
    setSelectedClass(selected);
  };
  return (
    <>
       <DropdownButton
          id="dropdown-basic-button"
          title={`Selected Class: ${selectedClass.className}`}
          onSelect={handleSelect}
        >
          {demoClassesData.map((classItem, index) => (
            <Dropdown.Item eventKey={classItem.className} key={index}>
              {classItem.className}
            </Dropdown.Item>
          ))}
        </DropdownButton>
        <Card className="mt-2">
          <Card.Header as="h6">
            Demo Classes for <strong>{selectedClass.className}</strong>
          </Card.Header>
          <Card.Body className="p-0 pb-1">
            <ListGroup variant="flush">
              {selectedClass.demoClasses.map((demoClass) => (
                <ListGroup.Item key={demoClass.id}>
                  <strong>{demoClass.date}</strong> {demoClass.time}
                </ListGroup.Item>
              ))}
            </ListGroup>
          </Card.Body>
        </Card> 
    </>
  );
}
