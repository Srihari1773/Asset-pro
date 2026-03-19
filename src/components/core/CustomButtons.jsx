import React, { useState } from 'react';
import { Button, Spinner, Stack } from 'react-bootstrap';

const CustomButtons = ({ 
  isShowPrimary = false, 
  isShowSecondary = false, 
  primaryText = 'Add', 
  secondaryText = 'Cancel', 
  onPrimaryClick, 
  onSecondaryClick 
}) => {
  const [loading, setLoading] = useState(false);

  // Handle primary button click
  const handlePrimaryClick = async () => {
    setLoading(true);
    if (onPrimaryClick) {
      await onPrimaryClick();
    }
    setLoading(false);
  };

  return (
    <Stack direction="horizontal" gap={2}>
      {isShowSecondary && (
        <Button
          variant="outline-primary"
          onClick={onSecondaryClick}
          disabled={loading} // Optional: disable button during loading
        >
          {secondaryText}
        </Button>
      )}

      {isShowPrimary && (
        <Button
          variant="primary"
          onClick={handlePrimaryClick}
          disabled={loading} // Optional: disable button during loading
        >
          {loading && <Spinner animation="border" size="sm" />} 
          {primaryText}
        </Button>
      )}
    </Stack>
  );
};

export default CustomButtons;
