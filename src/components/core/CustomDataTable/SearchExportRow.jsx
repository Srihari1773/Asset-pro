import React from 'react';

const SearchExportRow = ({ headerText, searchTerm, handleSearch, actionButtons }) => {
  return (
    <div className="mb-2">
      <div className="d-flex justify-content-between align-items-center mb-2">
        <div className="flex-column flex-header">
          <h5 className="mb-0">{headerText}</h5>
        </div>
        <div className="flex-column flex-search">
          <input
            type="text"
            placeholder="Search..."
            value={searchTerm}
            onChange={handleSearch}
            className="form-control"
            style={{ maxWidth: '300px' }}
          />
        </div>
        {
          actionButtons?.length>0 && 
          <div className="flex-buttons d-flex">
            {actionButtons && actionButtons.map((button, index) => (
              <div key={index} className="ms-2">
                {button}
              </div>
            ))}
          </div>
        } 
      </div>
    </div>
  );
}

export default SearchExportRow;

{/* <button className="btn btn-primary ms-2" onClick={handleExportExcel}>
            Export to CSV
          </button> */}
