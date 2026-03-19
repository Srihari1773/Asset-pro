import React from 'react';
import { Button, Card, ListGroup } from 'react-bootstrap';
import { IoMdPersonAdd } from "react-icons/io";
import { GrRefresh } from "react-icons/gr";

export default function CustomListGroup({
  header,
  rowClick,
  listData,
  showAdd,
  handleAdd,
  showRefresh,
  handleRefresh,
  moreText,
  handleMore
}) {
  return (
      <Card>
        <Card.Header className='fw-bold'>{header} 
        {
            showRefresh &&
            <span
              variant="link"
              className="float-end text-primary"
              onClick={handleRefresh}
              title="Refresh"
            >
              <GrRefresh />
            </span>
          }
          {
            showAdd && 
              <span
                variant="link"
                className="float-end text-primary mx-2"
                onClick={handleAdd}
                title="Add New Enquiry"
              >
                <IoMdPersonAdd />
              </span>
          }
        </Card.Header>
          <ListGroup variant="flush">
            {listData.map((listItem,index) => (
              <ListGroup.Item key={listItem.header+''+index} className='customcard' onClick={()=>rowClick(listItem.id)}>
                <div className='fs-6 text-primary fw-bold'>{listItem.header}</div>
                <p className='mb-0 fs-6'>{listItem.message}</p>
              </ListGroup.Item>
            ))} 
            <ListGroup.Item action onClick={handleMore} className="text-center text-primary">
              {moreText}
            </ListGroup.Item>
          </ListGroup>
      </Card>
  );
}
