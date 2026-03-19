import React from 'react';
import { Form, Stack } from 'react-bootstrap';

const CustomTextAreaField = React.forwardRef(({
  label,
  required,
  name,
  value,
  onChange,
  error,
  helperText,
  autocomplete = 'off',
  disabled = false,
  rows = 2,
  direction = 'column',
  size = 'md',
  ...inputProps
}, ref) => {
  return (
    <Stack direction={direction} gap={0}>
      <Form.Control
        as="textarea"
        id={name}
        name={name}
        size={size}
        rows={rows}
        value={value}
        onChange={onChange}
        isInvalid={!!error}
        autoComplete={autocomplete}
        disabled={disabled}
        ref={ref}
        {...inputProps}
      />
      {helperText && (
        <Form.Control.Feedback type="invalid" style={{ display: 'block' }}>
          {helperText}
        </Form.Control.Feedback>
      )}
    </Stack>
  );
});

export default CustomTextAreaField;
