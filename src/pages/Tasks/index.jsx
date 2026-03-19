import React, { useState } from 'react';
import { Card, ListGroup } from 'react-bootstrap';
import TaskList from './TaskList';
import { tasksData as mockTasks } from '../../data/tasksMockData';
import { GrRefresh } from 'react-icons/gr';
import { MdAddTask } from "react-icons/md";
import { useGlobalContext } from '../../context/GlobalProvider';
import AddTask from '../../components/forms/AddTask';
import { useNavigate } from "react-router-dom"; 

export default function Tasks() {
  const navigate = useNavigate();
  const { showToast, openModal, closeModal } = useGlobalContext();
  const [latestTasks, setLatestTasks] = useState(mockTasks);

  const handleAddNewTask=(newTask)=>{
    setLatestTasks([...latestTasks, newTask]);
  } 
  const handleAddCommentToTask=(updatedTask)=>{
    setLatestTasks([...latestTasks, updatedTask]);
    setLatestTasks(prevTasks => 
      prevTasks.map(task => task.id === updatedTask.id ? updatedTask : task)
    );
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
  const handleRowClick=(singleTask)=>{
    console.log(singleTask)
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
  const handleMore=()=>{
    navigate("/view-all-tasks");
  }
  return (
    <Card>
        <Card.Header className='fw-bold'>Sri hari
            <span
              variant="link"
              className="float-end text-primary"
              onClick={null}
              title="Refresh"
            >
              <GrRefresh />
            </span> 
              <span
                variant="link"
                className="float-end text-primary mx-2"
                onClick={handleAddTask}
                title="Add New Task"
              >
                <MdAddTask />
              </span> 
        </Card.Header>
          <ListGroup variant="flush">
            <TaskList tasks={latestTasks} rowClick={handleRowClick} />
            <ListGroup.Item action onClick={handleMore} className="text-center text-primary">
            View All Tasks
            </ListGroup.Item>
          </ListGroup>
      </Card>
  );
}
