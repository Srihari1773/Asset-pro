import React from 'react';
import { Container, Row, Col } from 'react-bootstrap'; 
import CustomDataTable from '../../components/core/CustomDataTable/CustomDataTable';
import { userHeaders, usersData } from '../../data/mockData';
import { FaUserPlus } from 'react-icons/fa';
import { useGlobalContext } from '../../context/GlobalProvider';
import AddUser from '../../components/forms/AddUser';


const Users = () => { 
  const { showToast, openModal, closeModal } = useGlobalContext();
  const handleEditCraneSubmit = (newCrane) => {
    showToast("Updated Successful!", "User details are updated successfully!");
    closeModal();
  };
  const handleAddUser = () => { 
      openModal(
        "Add User", 
        <AddUser
          type="add"
          data={null}
          onSubmit={handleEditCraneSubmit}
          closeModal={closeModal}
        />,
        "lg"
      ); 
  }; 

  const actionButtons = [
    <button key="add" className="btn btn-primary" onClick={handleAddUser}>
      <FaUserPlus /> Add User
    </button>
  ];
  

  return (
    <Container fluid className="bg-light">
      <Row>
        <Col xs={12} className='p-3'> 
          <CustomDataTable
            displayType='users'
            cardClass="my-custom-card-class"
            tableClass="my-custom-table-class"
            headerStyles="my-header-styles"
            headerText="User Details"
            headers={userHeaders}
            rows={usersData}
            actionButtons={actionButtons}
          />
        </Col>
      </Row>
    </Container>
  );
};

export default Users;
