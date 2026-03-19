import React, { useEffect, useState } from 'react';
import { Form, Row, Col, Alert, Container } from 'react-bootstrap';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { getYupSchema, transformTodayEnquiryData } from '../../utils/commonfunctions';
import { formConfig } from '../../components/forms/formConfig';
import CustomButtons from '../../components/core/CustomButtons';
import CustomInputFields from '../../components/core/CustomInputFields';
import { useGlobalContext } from '../../context/GlobalProvider';
import { v4 as uuidv4 } from 'uuid';
import { addTaskApi } from '../../services/tasks';
import { tasksData } from '../../data/tasksMockData';

const AddTask = ({ type, data, onSubmit, closeModal }) => {
  const [addTaskError, setAddTaskError] = useState('');
  const { showToast } = useGlobalContext();
 
  // Map and customize form fields based on type (edit/add)
  const formFields = formConfig['tasks'].fields.map(field => ({
    ...field,
    required: field.required,
  }));
  const schema = getYupSchema(formFields);

  const { control, handleSubmit, setValue, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: formFields.reduce((acc, field) => {
      acc[field.name] = ''; 
      return acc;
    }, {}),
  });

  useEffect(() => {
    let timer;
    if (addTaskError) {
      timer = setTimeout(() => {
        setAddTaskError('');
      }, 5000);
    }
    return () => clearTimeout(timer);
  }, [addTaskError]);

  useEffect(() => {
    if (type === 'edit' && data) {
      formFields.forEach(field => {
        setValue(field.name, data[field.name]);
      });
    }
  }, [type, data]);

  const handleFormSubmit = async (formData) => { 
    const uuid = uuidv4();
    const numbers = uuid.replace(/\D/g, '');
    let uniqueId = numbers.slice(0, 4); 
    formData.id= uniqueId;
    
    try {
      formData.status= 'New';
      const response = await addTaskApi(formData);
      showToast('Add Successful!', 'Task details are added successfully!'); 
      onSubmit(formData); 
      closeModal();
      // if (response.status === 201) {
      //   setAddTaskError('Task details added successfully!');
      //   onSubmit(response.data);
      // } else {
      //   setAddTaskError(response.message || 'Failed to add task');
      // }
    } catch (error) {
      setAddTaskError(error.message|| 'An unexpected error occurred. Please try again.');
    }
  };

  return (
    <Container>
      <Form onSubmit={handleSubmit(handleFormSubmit)}>
        <Row className="mb-4">
          {formFields.map(field => (
            <>
              <Col xs={12} sm={field.colSize || 6} className="mb-3" key={field.name}>
                <CustomInputFields
                  control={control}
                  field={field}
                  errors={errors} 
                />
              </Col>
            </>
          ))}
        </Row> 
        {addTaskError && (
          <Alert variant="danger" className="text-center">
            {addTaskError}
          </Alert>
        )} 
        <div className="d-flex justify-content-end mt-3 gap-3">
          <CustomButtons
            isShowPrimary={false}
            isShowSecondary={true}
            secondaryText="Cancel"
            onSecondaryClick={closeModal}
          />
          <CustomButtons
            isShowPrimary={true}
            primaryText={type === 'edit' ? 'Update' : 'Create Task'}
            onPrimaryClick={handleSubmit(handleFormSubmit)}
          />
        </div>
      </Form>
    </Container>
  );
};

export default AddTask;
