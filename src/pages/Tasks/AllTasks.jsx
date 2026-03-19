import React, { useState } from 'react';
import { Container, Row, Col } from 'react-bootstrap'; 
import CustomDataTable from '../../components/core/CustomDataTable/CustomDataTable';
import { taskHeaders, tasksData } from '../../data/tasksMockData';
import { FaUserPlus } from 'react-icons/fa';
import { useGlobalContext } from '../../context/GlobalProvider';
import AddUser from '../../components/forms/AddUser';
import { MdAddTask } from 'react-icons/md';
import AddTask from '../../components/forms/AddTask';
import ViewTask from '../../components/forms/ViewTask';


const AllTasks = () => { 
  const { showToast, openModal, closeModal } = useGlobalContext();
  const [latestTasks, setLatestTasks] = useState(tasksData);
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
  const handleAddNewTask=(newTask)=>{
    setLatestTasks([...latestTasks, newTask]);
  } 
  const handleAddTask=()=>{
    openModal(
      "Add New Task", 
      <AddTask
        type="add"
        data={null}
        onSubmit={handleAddNewTask}
        closeModal={closeModal}
      />,
      "md"
    ); 
  } 
  const actionButtons = [
    <button key="add" className="btn btn-primary"  onClick={handleAddTask}>
      <MdAddTask /> Add Task
    </button>
  ]; 
  const handleAddCommentToTask=(updatedTask)=>{
    setLatestTasks([...latestTasks, updatedTask]);
    setLatestTasks(prevTasks => 
      prevTasks.map(task => task.id === updatedTask.id ? updatedTask : task)
    );
  } 
  const handleRowClick=(type, singleTask)=>{
   if(type==='next'){
    openModal(
      "View Task", 
      <ViewTask
        type="view"
        task={singleTask}
        onSubmit={handleAddCommentToTask}
        closeModal={closeModal}
      />,
      "lg"
    ); 
   }
  }
  return (
    <Container fluid className="bg-light">
      <Row>
        <Col xs={12} className='p-3'> 
          <CustomDataTable
            displayType='tasks'
            cardClass="my-custom-card-class"
            tableClass="my-custom-table-class"
            headerStyles="my-header-styles"
            headerText="View All Tasks / Followups"
            headers={taskHeaders}
            rows={latestTasks}
            actionButtons={actionButtons}
            handleActionClick={handleRowClick}
          />
        </Col>
      </Row>
    </Container>
  );
};

export default AllTasks;
