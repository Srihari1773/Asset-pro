import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Form, Modal, Alert } from 'react-bootstrap';
import { FaUserCircle, FaEnvelope, FaPhone, FaBuilding, FaCheck } from 'react-icons/fa';
import './Profile.css';

const Profile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [showPwdModal, setShowPwdModal] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const [profile, setProfile] = useState({
    firstName: 'Amit',
    lastName: 'Patel',
    email: 'amit.patel@company.com',
    phone: '+91 98765 43210'
  });

  const [pwdForm, setPwdForm] = useState({ current: '', new: '', confirm: '' });

  const handleChange = (e) => setProfile({ ...profile, [e.target.name]: e.target.value });

  const handleSaveProfile = () => {
    setIsEditing(false);
    setSuccessMsg('Profile updated successfully!');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const handleSavePassword = (e) => {
    e.preventDefault();
    if (pwdForm.new !== pwdForm.confirm) {
      alert("New passwords don't match!");
      return;
    }
    setShowPwdModal(false);
    setPwdForm({ current: '', new: '', confirm: '' });
    setSuccessMsg('Password changed successfully!');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  return (
    <Container fluid className="p-4 bg-light profile-container">
      <div className="mb-4">
        <h4 className="fw-bold mb-1">My Profile</h4>
        <p className="text-muted mb-0 small">Manage your personal information and preferences</p>
      </div>

      {successMsg && (
        <Alert variant="success" className="mb-4 d-flex align-items-center">
          <FaCheck className="me-2" /> {successMsg}
        </Alert>
      )}

      <Row className="g-4">
        <Col md={4}>
          <Card className="border-0 shadow-sm rounded-3 text-center p-4">
            <Card.Body>
              <FaUserCircle size={100} className="text-secondary mb-3" />
              <h5 className="fw-bold mb-1">{profile.firstName} {profile.lastName}</h5>
              <p className="text-muted mb-3">Employee</p>
              
              <div className="d-flex justify-content-center gap-2 mb-4">
                {isEditing ? (
                  <Button variant="success" size="sm" className="px-3" onClick={handleSaveProfile}>Save Profile</Button>
                ) : (
                  <Button variant="primary" size="sm" className="px-3" onClick={() => setIsEditing(true)}>Edit Profile</Button>
                )}
                <Button variant="outline-danger" size="sm" onClick={() => setShowPwdModal(true)}>Change Password</Button>
              </div>

              <div className="text-start">
                <p className="mb-2 text-muted small"><FaEnvelope className="me-2" /> {profile.email}</p>
                <p className="mb-2 text-muted small"><FaPhone className="me-2" /> {profile.phone}</p>
                <p className="mb-0 text-muted small"><FaBuilding className="me-2" /> IT Department</p>
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col md={8}>
          <Card className="border-0 shadow-sm rounded-3 mb-4">
            <Card.Header className="bg-white border-0 pt-4 px-4">
              <h6 className="fw-bold mb-0">Personal Details</h6>
            </Card.Header>
            <Card.Body className="p-4">
              <Form>
                <Row className="mb-3">
                  <Col md={6}>
                    <Form.Group>
                      <Form.Label className="small text-muted fw-bold">First Name</Form.Label>
                      <Form.Control 
                        type="text" name="firstName" value={profile.firstName} 
                        onChange={handleChange} readOnly={!isEditing} 
                        className={!isEditing ? "bg-light" : ""} 
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group>
                      <Form.Label className="small text-muted fw-bold">Last Name</Form.Label>
                      <Form.Control 
                        type="text" name="lastName" value={profile.lastName} 
                        onChange={handleChange} readOnly={!isEditing} 
                        className={!isEditing ? "bg-light" : ""} 
                      />
                    </Form.Group>
                  </Col>
                </Row>
                <Row className="mb-3">
                  <Col md={6}>
                    <Form.Group>
                      <Form.Label className="small text-muted fw-bold">Email</Form.Label>
                      <Form.Control 
                        type="email" name="email" value={profile.email} 
                        onChange={handleChange} readOnly={!isEditing} 
                        className={!isEditing ? "bg-light" : ""} 
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group>
                      <Form.Label className="small text-muted fw-bold">Phone</Form.Label>
                      <Form.Control 
                        type="text" name="phone" value={profile.phone} 
                        onChange={handleChange} readOnly={!isEditing} 
                        className={!isEditing ? "bg-light" : ""} 
                      />
                    </Form.Group>
                  </Col>
                </Row>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Modal show={showPwdModal} onHide={() => setShowPwdModal(false)} centered>
        <Modal.Header closeButton className="border-0 pb-0">
          <Modal.Title className="fw-bold h5">Change Password</Modal.Title>
        </Modal.Header>
        <Modal.Body className="pt-3">
          <Form onSubmit={handleSavePassword}>
            <Form.Group className="mb-3">
              <Form.Label className="small fw-bold text-muted">Current Password</Form.Label>
              <Form.Control type="password" required value={pwdForm.current} onChange={e => setPwdForm({...pwdForm, current: e.target.value})} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label className="small fw-bold text-muted">New Password</Form.Label>
              <Form.Control type="password" required value={pwdForm.new} onChange={e => setPwdForm({...pwdForm, new: e.target.value})} />
            </Form.Group>
            <Form.Group className="mb-4">
              <Form.Label className="small fw-bold text-muted">Confirm New Password</Form.Label>
              <Form.Control type="password" required value={pwdForm.confirm} onChange={e => setPwdForm({...pwdForm, confirm: e.target.value})} />
            </Form.Group>
            <div className="d-flex justify-content-end gap-2">
              <Button variant="light" onClick={() => setShowPwdModal(false)}>Cancel</Button>
              <Button variant="primary" type="submit">Change Password</Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>

    </Container>
  );
};

export default Profile;
