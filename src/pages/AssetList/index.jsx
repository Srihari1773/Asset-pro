import React, { useState, useMemo } from 'react';
import { Container, Row, Col, Card, Form, InputGroup, Button, Table, Badge } from 'react-bootstrap';
import { FaSearch, FaFileExport, FaEye } from 'react-icons/fa';
import { useLocation } from 'react-router-dom';
import { mockAssetsList } from '../../data/assetsMockData';
import './AssetList.css';

const AssetList = () => {
  const location = useLocation();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState(location.state?.statusFilter || 'All Status');
  const [categoryFilter, setCategoryFilter] = useState('All Categories');
  const [conditionFilter, setConditionFilter] = useState(location.state?.conditionFilter || 'All Conditions');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Assigned': return <Badge bg="primary" className="fw-normal px-3 py-2 rounded-pill bg-opacity-10 text-primary">Assigned</Badge>;
      case 'Available': return <Badge bg="success" className="fw-normal px-3 py-2 rounded-pill bg-opacity-10 text-success">Available</Badge>;
      case 'Under Maintenance': return <Badge bg="warning" className="fw-normal px-3 py-2 rounded-pill bg-opacity-10 text-warning">Under Maintenance</Badge>;
      case 'Retired': return <Badge bg="secondary" className="fw-normal px-3 py-2 rounded-pill bg-opacity-10 text-secondary">Retired</Badge>;
      default: return <Badge bg="secondary">{status}</Badge>;
    }
  };

  const getConditionText = (condition) => {
    switch (condition) {
      case 'Excellent': return <span className="text-success fw-medium px-2 py-1 rounded bg-success bg-opacity-10 border border-success border-opacity-25">{condition}</span>;
      case 'Good': return <span className="text-primary fw-medium px-2 py-1 rounded bg-primary bg-opacity-10 border border-primary border-opacity-25">{condition}</span>;
      case 'Fair': return <span className="text-warning fw-medium px-2 py-1 rounded bg-warning bg-opacity-10 border border-warning border-opacity-25">{condition}</span>;
      case 'Poor': return <span className="text-danger fw-medium px-2 py-1 rounded bg-danger bg-opacity-10 border border-danger border-opacity-25">{condition}</span>;
      default: return <span>{condition}</span>;
    }
  };

  const filteredAssets = useMemo(() => {
    return mockAssetsList.filter(asset => {
      const matchSearch = asset.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        asset.serial.toLowerCase().includes(searchTerm.toLowerCase()) ||
        asset.id.toLowerCase().includes(searchTerm.toLowerCase());
      const matchStatus = statusFilter === 'All Status' || asset.status === statusFilter;
      const matchCategory = categoryFilter === 'All Categories' || asset.category === categoryFilter;
      const matchCondition = conditionFilter === 'All Conditions' ||
        (conditionFilter === 'Action Required' ? (asset.condition === 'Fair' || asset.condition === 'Poor') : asset.condition === conditionFilter);
      return matchSearch && matchStatus && matchCategory && matchCondition;
    });
  }, [searchTerm, statusFilter, categoryFilter, conditionFilter]);

  const totalPages = Math.ceil(filteredAssets.length / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentAssets = filteredAssets.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  const uniqueCategories = ['All Categories', ...new Set(mockAssetsList.map(a => a.category))];
  const uniqueStatuses = ['All Status', ...new Set(mockAssetsList.map(a => a.status))];
  const uniqueConditions = ['All Conditions', 'Action Required', ...new Set(mockAssetsList.map(a => a.condition))];

  const handleExport = () => {
    const headers = ['Asset ID', 'Name', 'Category', 'Serial Number', 'Status', 'Condition', 'Value (INR)', 'Assigned To'];

    const csvRows = filteredAssets.map(asset => {
      const escapeCsv = (field) => `"${String(field || '').replace(/"/g, '""')}"`;

      return [
        escapeCsv(asset.id),
        escapeCsv(asset.name),
        escapeCsv(asset.category),
        escapeCsv(asset.serial),
        escapeCsv(asset.status),
        escapeCsv(asset.condition),
        escapeCsv(String(asset.value).replace(/,/g, '')),
        escapeCsv(asset.assignedTo || 'Unassigned')
      ].join(',');
    });

    const csvContent = [headers.join(','), ...csvRows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `Asset_List_Export.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    
    <Container fluid className="p-4 bg-light asset-list-container">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h4 className="fw-bold mb-1">Asset Management</h4>
          <p className="text-muted mb-0 small">Manage all your company assets</p>
        </div>
      </div>

      <Card className="border-0 shadow-sm rounded-3">
        <Card.Body className="p-4">
          <Row className="mb-4 g-3">
            <Col md={4}>
              <InputGroup>
                <InputGroup.Text className="bg-white border-end-0 text-muted">
                  <FaSearch />
                </InputGroup.Text>
                <Form.Control
                  placeholder="Search by name/serial..."
                  className="border-start-0"
                  value={searchTerm}
                  onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
                />
              </InputGroup>
            </Col>
            <Col md={2}>
              <Form.Select value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }}>
                {uniqueStatuses.map(status => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </Form.Select>
            </Col>
            <Col md={2}>
              <Form.Select value={categoryFilter} onChange={(e) => { setCategoryFilter(e.target.value); setCurrentPage(1); }}>
                {uniqueCategories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </Form.Select>
            </Col>
            <Col md={2}>
              <Form.Select value={conditionFilter} onChange={(e) => { setConditionFilter(e.target.value); setCurrentPage(1); }}>
                {uniqueConditions.map(cond => (
                  <option key={cond} value={cond}>{cond}</option>
                ))}
              </Form.Select>
            </Col>
            <Col md={2} className="text-end">
              <Button variant="outline-dark" className="w-100 d-flex align-items-center justify-content-center gap-2" onClick={handleExport}>
                <FaFileExport /> Export
              </Button>
            </Col>
          </Row>

          <div className="table-responsive">
            {filteredAssets.length === 0 ? (
              <div className="text-center py-5 text-muted">No assets found matching your criteria.</div>
            ) : (
              <Table hover className="align-middle text-nowrap asset-table">
                <thead className="text-muted bg-light">
                  <tr>
                    <th className="fw-medium py-3 border-0 rounded-start">Asset ID</th>
                    <th className="fw-medium py-3 border-0">Name</th>
                    <th className="fw-medium py-3 border-0">Category</th>
                    <th className="fw-medium py-3 border-0">Serial Number</th>
                    <th className="fw-medium py-3 border-0">Status</th>
                    <th className="fw-medium py-3 border-0">Condition</th>
                    <th className="fw-medium py-3 border-0">Value (₹)</th>
                    <th className="fw-medium py-3 border-0 rounded-end">Actions</th>
                  </tr>
                </thead>
                <tbody className="border-top-0">
                  {currentAssets.map((asset, idx) => (
                    <tr key={idx}>
                      <td className="fw-medium text-dark">{asset.id}</td>
                      <td>
                        <div className="fw-medium text-dark">{asset.name}</div>
                        {asset.assignedTo && <div className="text-muted small asset-assignee">Assigned to: {asset.assignedTo}</div>}
                      </td>
                      <td className="text-muted">{asset.category}</td>
                      <td className="text-muted">{asset.serial}</td>
                      <td>{getStatusBadge(asset.status)}</td>
                      <td>{getConditionText(asset.condition)}</td>
                      <td className="fw-medium">₹{asset.value}</td>
                      <td>
                        <Button variant="link" className="text-muted p-0 border-0">
                          <FaEye />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            )}
          </div>

          <div className="d-flex justify-content-between align-items-center mt-3 text-muted small">
            <div>Showing {filteredAssets.length > 0 ? startIndex + 1 : 0} to {Math.min(startIndex + itemsPerPage, filteredAssets.length)} of {filteredAssets.length} assets</div>
            <div className="d-flex gap-2 align-items-center">
              <Button variant="outline-secondary" size="sm" className="border-0" disabled={currentPage === 1} onClick={() => handlePageChange(currentPage - 1)}>Previous</Button>

              <div className="d-flex gap-1">
                {[...Array(totalPages)].map((_, i) => {
                  const p = i + 1;
                  if (p === 1 || p === totalPages || (p >= currentPage - 1 && p <= currentPage + 1)) {
                    return (
                      <Button
                        key={p}
                        variant={p === currentPage ? "primary" : "outline-secondary"}
                        size="sm"
                        className={p === currentPage ? "px-3" : "border-0 text-dark"}
                        onClick={() => handlePageChange(p)}
                      >
                        {p}
                      </Button>
                    );
                  } else if (p === currentPage - 2 || p === currentPage + 2) {
                    return <span key={`ellipsis-${p}`} className="px-1 text-muted">...</span>;
                  }
                  return null;
                })}
              </div>

              <Button variant="outline-secondary" size="sm" className="border-0 text-dark" disabled={currentPage === totalPages || totalPages === 0} onClick={() => handlePageChange(currentPage + 1)}>Next</Button>
            </div>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default AssetList;
