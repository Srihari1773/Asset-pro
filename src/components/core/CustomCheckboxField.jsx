import React from 'react';
import { Form, Stack } from 'react-bootstrap';

const CustomCheckboxField = React.forwardRef(({
  label,
  name,
  options = [],
  value = [],
  onChange,
  error,
  errorMessage,
  disabled = false,
  ...checkboxProps
}, ref) => {
  const handleChange = (e) => {
    const { value: checkboxValue, checked } = e.target;
    let newValue;
    if (checked) {
      newValue = [...value, checkboxValue];
    } else {
      newValue = value.filter(v => v !== checkboxValue);
    }
    onChange({ target: { name, value: newValue } });
  };

  return (
    <Stack direction="column" gap={1} ref={ref}>
      {/* {label && (
        <Form.Label>
          {label}
        </Form.Label>
      )} */}
      <Stack
        direction="horizontal"
        gap={2}
        style={{ flexWrap: 'wrap', alignItems: 'flex-start' }}
      >
        {options.map((option, index) => (
          <Form.Check
            key={index}
            type="checkbox"
            id={`${name}-${index}`}
            name={name}
            value={option.value}
            label={option.label}
            checked={value.includes(option.value)}
            onChange={handleChange}
            disabled={disabled}
            {...checkboxProps}
            style={{ marginBottom: '0rem' }}
          />
        ))}
      </Stack>
      {error && (
        <Form.Control.Feedback type="invalid" style={{ display: 'block', marginTop: '0.5rem' }}>
          {errorMessage}
        </Form.Control.Feedback>
      )}
    </Stack>
  );
});

export default CustomCheckboxField;
