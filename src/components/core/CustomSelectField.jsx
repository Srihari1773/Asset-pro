import React from 'react';
import { Form, Stack } from 'react-bootstrap';

const CustomSelectField = React.forwardRef(({
  label,
  required,
  name,
  value,
  onChange,
  options,
  error,
  errorMessage,
  disabled = false,
  ...selectProps
}, ref) => {
  return (
    <Stack direction="column" gap={2}>
      <Form.Control
        as="select"
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        isInvalid={error}
        disabled={disabled}
        ref={ref}
        {...selectProps}
      >
        <option value="" disabled>Select an option</option>
        {options.map((option, index) => (
          <option key={index} value={option.value}>
            {option.label}
          </option>
        ))}
      </Form.Control>
      {error && (
        <Form.Control.Feedback type="invalid" style={{ display: 'block' }}>
          {errorMessage}
        </Form.Control.Feedback>
      )}
    </Stack>
  );
});

export default CustomSelectField;
