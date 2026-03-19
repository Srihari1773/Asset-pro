import React, { useState } from 'react';
import { Button, Popover, OverlayTrigger } from 'react-bootstrap';
import { FaEllipsisV, FaArrowRight, FaEdit, FaTrashAlt, FaCogs, FaEye } from 'react-icons/fa';
import { LuEye } from "react-icons/lu";
import { MdArrowForwardIos } from "react-icons/md";
import './ActionCell.css'; // Import your custom CSS file

const ActionCell = ({ displayType, row,  handleClick }) => {
  const [popoverShow, setPopoverShow] = useState(false);

  const togglePopover = () => setPopoverShow(!popoverShow);

  const renderPopoverContent = () => {
    if (displayType === 'users') {
      return (
        <ul className="list-unstyled mb-0">
          <li className="d-flex align-items-center mb-2" onClick={() => handleClick({ type: 'view', row })}>
            <FaEye />
            <span className='mx-2'>View</span> 
          </li>
          <li className="d-flex align-items-center mb-2" onClick={() => handleClick({ type: 'edit', row })}>
            <FaEdit />
            <span className='mx-2'>Edit</span> 
          </li>
          <li className="d-flex align-items-center" onClick={() => handleClick({ type: 'delete', row })}>
            <FaTrashAlt />
            <span className='mx-2'>Delete</span> 
          </li>
        </ul>
      );
    }  
    return null;
  };

  return (
    <td style={{textAlign:'center'}}>
      {(displayType === 'users' || displayType === 'devices') ? (
        <OverlayTrigger
          show={popoverShow}
          onToggle={togglePopover}
          trigger="click"
          placement="bottom"
          overlay={
            <Popover id={`popover-${row.id}`}>
              <Popover.Body>
                {renderPopoverContent()}
              </Popover.Body>
            </Popover>
          }
        >
          <Button variant="link" className="custom-button" onClick={togglePopover}>
            <FaEllipsisV />
          </Button>
        </OverlayTrigger>
      ) : (
        <Button variant="link" className="custom-button"  onClick={() => handleClick({ type: 'next', row })}>
          <MdArrowForwardIos />
        </Button>
      )}
    </td>
  );
};

export default ActionCell;
