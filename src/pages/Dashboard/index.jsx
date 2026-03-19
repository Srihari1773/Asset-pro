import React, { useMemo } from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap'; 
import { FaLaptop, FaTools, FaCheckCircle, FaExclamationTriangle } from 'react-icons/fa';
import { mockAssetsList, mockActivityList } from '../../data/assetsMockData';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();

  const metrics = useMemo(() => {
    const total = mockAssetsList.length;
    const assigned = mockAssetsList.filter(a => a.status === 'Assigned').length;
    const maintenance = mockAssetsList.filter(a => a.status === 'Under Maintenance').length;
    const critical = mockAssetsList.filter(a => a.condition === 'Poor' || a.condition === 'Fair').length;

    const categories = mockAssetsList.reduce((acc, asset) => {
      acc[asset.category] = (acc[asset.category] || 0) + 1;
      return acc;
    }, {});

    const sortedCats = Object.entries(categories).sort((a,b) => b[1] - a[1]).slice(0, 4); 
    const otherCount = Object.entries(categories).sort((a,b) => b[1] - a[1]).slice(4).reduce((sum, [,c]) => sum + c, 0);
    
    if (otherCount > 0) sortedCats.push(['Others', otherCount]);

    const colors = ['#0d6efd', '#0dcaf0', '#198754', '#ffc107', '#6c757d'];

    let currentPercent = 0;
    const donutData = sortedCats.map(([name, count], idx) => {
      const percentage = Math.round((count / total) * 100);
      const start = currentPercent;
      const end = currentPercent + percentage;
      currentPercent += percentage;
      return {
        name,
        count,
        percentage,
        color: colors[idx % colors.length],
        start,
        end: idx === sortedCats.length - 1 ? 100 : end
      };
    });

    const conicStr = donutData.map(d => `${d.color} ${d.start}% ${d.end}%`).join(', ');

    return { total, assigned, maintenance, critical, donutData, conicStr };
  }, []);

  const summaryCards = [
    { title: "Total Assets", filter: "All Status", count: metrics.total, icon: <FaLaptop size={24} />, color: "primary", bg: "primary" },
    { title: "Assigned", filter: "Assigned", count: metrics.assigned, icon: <FaCheckCircle size={24} />, color: "success", bg: "success" },
    { title: "Under Maintenance", filter: "Under Maintenance", count: metrics.maintenance, icon: <FaTools size={24} />, color: "warning", bg: "warning" },
    { title: "Action Required", filter: "Action Required", count: metrics.critical, icon: <FaExclamationTriangle size={24} />, color: "danger", bg: "danger" },
  ];

  const handleCardClick = (filter) => {
    if (filter === "Action Required") {
      navigate('/asset-list', { state: { conditionFilter: "Action Required" } });
    } else {
      navigate('/asset-list', { state: { statusFilter: filter } });
    }
  };

  return (
    <Container fluid className="p-4 bg-light dashboard-container"> 
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h4 className="fw-bold mb-1">Dashboard</h4>
          <p className="text-muted mb-0 small">Overview of your asset management system</p>
        </div>
      </div>

      <Row className='mb-4 g-3'> 
        {summaryCards.map((card, index) => (
          <Col xs={12} sm={6} lg={3} key={index}>
            <Card 
              className="border-0 shadow-sm rounded-3 h-100" 
              style={{ cursor: 'pointer', transition: 'transform 0.2s' }}
              onClick={() => handleCardClick(card.filter)}
              onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <Card.Body className="d-flex align-items-center p-4">
                <div className={`text-${card.color} bg-${card.bg} bg-opacity-10 p-3 rounded-circle me-3`}>
                  {card.icon}
                </div>
                <div>
                  <h6 className="text-muted fw-normal mb-1">{card.title}</h6>
                  <h3 className="fw-bold mb-0">{card.count}</h3>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <Row className="g-3">
        <Col lg={8}>
          <Card className="border-0 shadow-sm rounded-3 h-100">
            <Card.Header className="bg-white border-0 pt-4 pb-0 px-4">
              <h6 className="fw-bold mb-0">Recent Activity</h6>
            </Card.Header>
            <Card.Body className="p-4">
              {mockActivityList.map((activity) => (
                <div key={activity.id} className="d-flex align-items-start mb-4">
                  <div className={`bg-${activity.color} bg-opacity-10 text-${activity.color} p-2 rounded-circle me-3 mt-1`}>
                    {activity.iconRef === 'CheckCircle' && <FaCheckCircle />}
                    {activity.iconRef === 'Tools' && <FaTools />}
                    {activity.iconRef === 'ExclamationTriangle' && <FaExclamationTriangle />}
                  </div>
                  <div>
                    <p className="mb-0 fw-medium">{activity.message}</p>
                    <p className="text-muted small mb-0">{activity.time}</p>
                  </div>
                </div>
              ))}
              {mockActivityList.length === 0 && (
                <p className="text-muted small">No recent activity to display.</p>
              )}
            </Card.Body>
          </Card>
        </Col>
        
        <Col lg={4}>
          <Card className="border-0 shadow-sm rounded-3 h-100">
             <Card.Header className="bg-white border-0 pt-4 pb-0 px-4">
              <h6 className="fw-bold mb-0">Assets by Category</h6>
            </Card.Header>
            <Card.Body className="p-4 d-flex align-items-center justify-content-center flex-column">
              <div 
                className="mb-4 shadow-sm donut-chart-container"
                style={{ background: `conic-gradient(${metrics.conicStr})` }}
              >
                <div className="bg-white d-flex flex-column align-items-center justify-content-center shadow-sm donut-chart-inner">
                  <span className="fw-bold fs-3 text-dark">{metrics.total}</span>
                  <span className="text-muted small">Total</span>
                </div>
              </div>

              <div className="w-100 mt-2 px-2">
                {metrics.donutData.map(d => (
                  <div key={d.name} className="d-flex justify-content-between align-items-center mb-2 small">
                    <div className="d-flex align-items-center">
                      <span 
                        className="rounded-circle d-inline-block me-2 chart-legend-color" 
                        style={{ backgroundColor: d.color }}
                      ></span>
                      <span className="text-muted">{d.name} ({d.percentage}%)</span>
                    </div>
                    <span className="fw-bold">{d.count}</span>
                  </div>
                ))}
              </div>

            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Dashboard;
