import React, { useState } from 'react';
import { Container, Card, Table, Badge, Button, Modal, Form, Alert } from 'react-bootstrap';
import './Maintenance.css';

const initialTickets = [
  { id: 'TKT-101', asset: 'HP LaserJet Printer', date: '2024-03-18', status: 'In Progress', priority: 'High', technician: 'Ravi Kumar' },
  { id: 'TKT-102', asset: 'Office Chair Executive', date: '2024-03-17', status: 'Pending Parts', priority: 'Medium', technician: 'Suresh Das' },
  { id: 'TKT-103', asset: 'MacBook Pro 16"', date: '2024-03-15', status: 'Resolved', priority: 'High', technician: 'Anita Singh' },
];

const Maintenance = () => {
  const [tickets, setTickets] = useState(initialTickets);
  const [showModal, setShowModal] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [newTicket, setNewTicket] = useState({ asset: '', priority: 'Low', description: '' });

  const handleClose = () => {
    setShowModal(false);
    setNewTicket({ asset: '', priority: 'Low', description: '' });
  };
  const handleShow = () => setShowModal(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newTicket.asset) return;
    
    const ticketId = `TKT-${104 + (tickets.length - 3)}`;
    const today = new Date().toISOString().split('T')[0];
    
    const addedTicket = {
      id: ticketId,
      asset: newTicket.asset,
      date: today,
      status: 'Open',
      priority: newTicket.priority,
      technician: 'Unassigned'
    };
    
    setTickets([addedTicket, ...tickets]);
    setShowAlert(true);
    handleClose();
    setTimeout(() => setShowAlert(false), 3000);
  };

  return (
    <Container fluid className="p-4 bg-light maintenance-container">
      {showAlert && <Alert variant="success" onClose={() => setShowAlert(false)} dismissible>Ticket created successfully!</Alert>}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h4 className="fw-bold mb-1">Maintenance</h4>
          <p className="text-muted mb-0 small">Manage repair and maintenance tickets</p>
        </div>
        <Button variant="primary" onClick={handleShow}>Create Ticket</Button>
      </div>

      <Card className="border-0 shadow-sm rounded-3">
        <Card.Body className="p-0">
          <Table hover className="align-middle text-nowrap mb-0 maintenance-table">
            <thead className="text-muted bg-light">
              <tr>
                <th className="fw-medium py-3 border-0 ps-4">Ticket ID</th>
                <th className="fw-medium py-3 border-0">Asset</th>
                <th className="fw-medium py-3 border-0">Reported Date</th>
                <th className="fw-medium py-3 border-0">Priority</th>
                <th className="fw-medium py-3 border-0">Technician</th>
                <th className="fw-medium py-3 border-0 pe-4">Status</th>
              </tr>
            </thead>
            <tbody className="border-top-0">
              {tickets.map((ticket, idx) => (
                <tr key={idx}>
                  <td className="fw-medium text-primary ps-4">{ticket.id}</td>
                  <td className="fw-medium">{ticket.asset}</td>
                  <td className="text-muted">{ticket.date}</td>
                  <td>
                    <Badge bg={ticket.priority === 'High' ? 'danger' : 'warning'} className="bg-opacity-10 text-dark border fw-normal">{ticket.priority}</Badge>
                  </td>
                  <td>{ticket.technician}</td>
                  <td className="pe-4">
                    <Badge bg={ticket.status === 'Resolved' ? 'success' : 'primary'} className="fw-normal px-2 py-1 rounded bg-opacity-10 text-dark">
                        {ticket.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>

      <Modal show={showModal} onHide={handleClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>Create New Ticket</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Asset Name / ID</Form.Label>
              <Form.Control 
                type="text" 
                placeholder="e.g. Dell XPS 15 (AST001)" 
                value={newTicket.asset}
                onChange={(e) => setNewTicket({...newTicket, asset: e.target.value})}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Priority</Form.Label>
              <Form.Select 
                value={newTicket.priority}
                onChange={(e) => setNewTicket({...newTicket, priority: e.target.value})}
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </Form.Select>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Issue Description</Form.Label>
              <Form.Control 
                as="textarea" 
                rows={3} 
                placeholder="Describe the issue..."
                value={newTicket.description}
                onChange={(e) => setNewTicket({...newTicket, description: e.target.value})}
                required
              />
            </Form.Group>
            <div className="text-end">
              <Button variant="secondary" className="me-2" onClick={handleClose}>
                Cancel
              </Button>
              <Button variant="primary" type="submit">
                Submit Ticket
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>

    </Container>
  );
};

export default Maintenance;
