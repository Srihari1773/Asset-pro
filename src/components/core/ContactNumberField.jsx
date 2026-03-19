import React, { useEffect, useState } from 'react';
import { Form, InputGroup, Row, Col } from 'react-bootstrap';
import CustomTextBox from './CustomTextBox';

const ContactNumberField = ({ label, required, value, onChange, error, helperText, disabled }) => {
  const [countryCode, setCountryCode] = useState('+1');
  const [phoneNumber, setPhoneNumber] = useState('');

  useEffect(() => {
    if (value) {
      let phoneNumber = value;
      if (phoneNumber.startsWith('+')) {
        // Remove the country code (e.g., '+1') from the beginning
        phoneNumber = phoneNumber.replace(/^\+\d+\s*/, '');
      }
      setPhoneNumber(phoneNumber);
    }
  }, [value]);

  const handleCountryCodeChange = (event) => {
    event.stopPropagation();
    const updatedCountryCode = event.target.value;
    setCountryCode(updatedCountryCode);
    onChange(`${updatedCountryCode} ${phoneNumber}`);
  };

  const handlePhoneNumberChange = (event) => {
    const updatedPhoneNumber = event.target.value;
    setPhoneNumber(updatedPhoneNumber);
    onChange(`${countryCode} ${updatedPhoneNumber}`);
  };

  return (
    <Form.Group>
      {label && (
        <Form.Label htmlFor="mobile">
          {label}{required && <span style={{ color: 'red' }}> *</span>}
        </Form.Label>
      )}
      <Row>
        <Col xs={2} className="p-0">
          <CustomTextBox
            name="mobile-countryCode"
            type="text"
            size="sm"
            value={countryCode}
            onChange={handleCountryCodeChange}
            label=""
            disabled={true}
            error={error}
            style={{ textAlign: 'center', fontWeight: 'bold' }}
          />
        </Col>
        <Col xs={10} className="p-0">
          <CustomTextBox
            name="mobile-phoneNumber"
            type="text"
            size="sm"
            value={phoneNumber}
            onChange={handlePhoneNumberChange}
            placeholder="(123)456-7890"
            label=""
            disabled={disabled}
            error={error}
          />
        </Col>
      </Row>
      {helperText && (
        <Form.Text className="text-danger">
          {helperText}
        </Form.Text>
      )}
    </Form.Group>
  );
};

export default ContactNumberField;
