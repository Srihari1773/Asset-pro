import React from 'react'; 
const TaskList = ({ tasks, rowClick }) => {
  
  return (
    <>
      {tasks.filter(task => task.status !== 'completed').map(task => ( 
        <div key={task.id} className="taskItem border-0 p-2 border-bottom" onClick={e=>rowClick(task)}> 
            <h6 className='fs-6 mb-0 text-primary'>{task.title}</h6>
            <p className='fs-6 mb-0'>
              { task.description.length > 70 ? task.description.slice(0, 70) + '...' : task.description}
            </p>
            <small className='mb-0 text-muted'>Reminder: {new Date(task.reminder).toLocaleString()}</small>
        </div> 
      ))}
    </>
  );
};

export default TaskList;
