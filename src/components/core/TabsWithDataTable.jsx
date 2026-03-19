import React, { useState, useEffect } from "react";
import CustomDataTable from "./CustomDataTable/CustomDataTable";

const TabsWithDataTable = ({ header='', tabsArray, batchData, tableHeaders, actionButtons, handleActionClick }) => {
  const [activeTab, setActiveTab] = useState(tabsArray[0]);
  const [filteredData, setFilteredData] = useState(batchData);

  useEffect(() => {
    // Filter data whenever the activeTab changes
    if (activeTab === tabsArray[0]) {
      setFilteredData(batchData);
    } else {
      const filtered = batchData.filter((batch) => batch.status === activeTab);
      console.log(filtered,  activeTab)
      setFilteredData(filtered);
    }

  }, [activeTab, batchData, tabsArray]);

  const handleTabClick = (tab) => {
    setActiveTab(tab);
  };

  return (
    <div>
      <ul className="nav nav-tabs position-relative">
        {tabsArray.map((tab) => (
          <li key={tab} className="nav-item">
            <button
              className={`nav-link ${activeTab === tab ? "active" : ""}`}
              onClick={() => handleTabClick(tab)}
            >
              {tab}
            </button>
          </li>
        ))} 
        {
          actionButtons?.length>0 && 
          <div className="tabs-buttons d-flex position-absolute end-0 gap-2">
            {actionButtons}
          </div>
        } 
      </ul>

      <div className="tab-content mt-0 border-top-0">
        <CustomDataTable
          displayType="batch"
          cardClass="batch-table-card"
          headerText={`${activeTab} ${header} Data`}
          tableClass="table-striped"
          headerStyles="thead-dark"
          headers={tableHeaders}
          rows={filteredData}
          actionButtons={[]} 
          handleActionClick={handleActionClick}
        />
      </div>
    </div>
  );
};

export default TabsWithDataTable;
