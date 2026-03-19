import React, { useState } from 'react';
import { Form, InputGroup, Button, Stack } from 'react-bootstrap';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import ContactNumberField from './ContactNumberField';

const CustomTextBox = React.forwardRef(({
  label,
  required,
  name,
  type = 'text',
  direction = 'column',
  size = 'md',
  value,
  onChange,
  error,
  helperText,
  autocomplete = 'off',
  disabled = false,
  ...inputProps
}, ref) => {
  const [showPassword, setShowPassword] = useState(false);

  const handleClickShowPassword = () => setShowPassword(!showPassword);


  return (
    <Stack direction={direction} gap={0}>
      {label && (
        <Form.Label htmlFor={name}>
          {label}{required && <span style={{ color: 'red' }}> *</span>}
        </Form.Label>
      )}
      <InputGroup>
        <Form.Control
          id={name}
          name={name}
          size={size}
          type={type === 'password' ? (showPassword ? 'text' : 'password') : type}
          value={value}
          onChange={onChange}
          isInvalid={error}
          autoComplete={autocomplete}
          disabled={disabled}
          ref={ref}
          {...inputProps}
        />
        {type === 'password' && (
          <InputGroup.Append>
            <Button
              variant="outline-secondary"
              onClick={handleClickShowPassword}
              disabled={disabled}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </Button>
          </InputGroup.Append>
        )}
      </InputGroup>
      {helperText && (
        <Form.Control.Feedback type="invalid" style={{ display: 'block' }}>
          {helperText}
        </Form.Control.Feedback>
      )}
    </Stack>
  );
});

export default CustomTextBox;
