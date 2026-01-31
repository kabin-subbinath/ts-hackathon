import React from 'react';
import { Card, Row, Col, Button, ProgressBar, ListGroup } from 'react-bootstrap';
import { FaUserGraduate, FaRobot, FaHeartbeat, FaBriefcase, FaPrint, FaFileAlt, FaCalendarAlt, FaBell } from 'react-icons/fa';

const DashboardHome = ({ setActiveTab }) => {
  return (
    <div className="dashboard-home animate-fade-in">
      {/* Welcome Section */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold text-dark">Welcome back, Student! 👋</h2>
          <p className="text-muted">Here's what's happening on your campus today.</p>
        </div>
        <div className="d-flex align-items-center gap-3">
          <div className="text-end d-none d-md-block">
            <h5 className="m-0 fw-bold">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}</h5>
            <small className="text-muted">Spring Semester 2026</small>
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <Row className="g-4 mb-4">
        <Col md={3}>
          <Card className="border-0 shadow-sm h-100 hover-card bg-primary text-white">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-start">
                <div>
                  <h6 className="opacity-75 mb-2">Upcoming Exams</h6>
                  <h3 className="fw-bold mb-0">3</h3>
                </div>
                <FaFileAlt size={24} className="opacity-50" />
              </div>
              <div className="mt-3">
                <small className="opacity-75">Next: Data Structures (2 days)</small>
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="border-0 shadow-sm h-100 hover-card bg-success text-white">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-start">
                <div>
                  <h6 className="opacity-75 mb-2">Job Matches</h6>
                  <h3 className="fw-bold mb-0">12</h3>
                </div>
                <FaBriefcase size={24} className="opacity-50" />
              </div>
              <div className="mt-3">
                <small className="opacity-75">2 new today</small>
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="border-0 shadow-sm h-100 hover-card bg-warning text-dark">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-start">
                <div>
                  <h6 className="opacity-75 mb-2">Print Queue</h6>
                  <h3 className="fw-bold mb-0">Empty</h3>
                </div>
                <FaPrint size={24} className="opacity-50" />
              </div>
              <div className="mt-3">
                <small className="opacity-75">Ready to print</small>
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="border-0 shadow-sm h-100 hover-card bg-info text-white">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-start">
                <div>
                  <h6 className="opacity-75 mb-2">Wellness Score</h6>
                  <h3 className="fw-bold mb-0">92%</h3>
                </div>
                <FaHeartbeat size={24} className="opacity-50" />
              </div>
              <div className="mt-3">
                <small className="opacity-75">Great job this week!</small>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="g-4">
        {/* Quick Access Modules */}
        <Col lg={8}>
          <Card className="border-0 shadow-sm h-100">
            <Card.Header className="bg-white border-0 pt-4 px-4 pb-0 d-flex justify-content-between align-items-center">
              <h5 className="fw-bold mb-0">Quick Access Modules</h5>
            </Card.Header>
            <Card.Body className="p-4">
              <Row className="g-3">
                <Col md={4}>
                  <div className="module-shortcut p-3 rounded-3 border text-center cursor-pointer h-100" onClick={() => setActiveTab('placement')}>
                    <div className="icon-box bg-light-primary text-primary mx-auto mb-3">
                      <FaUserGraduate size={24} />
                    </div>
                    <h6 className="fw-bold">Placement</h6>
                    <p className="small text-muted mb-0">Jobs & Internships</p>
                  </div>
                </Col>
                <Col md={4}>
                  <div className="module-shortcut p-3 rounded-3 border text-center cursor-pointer h-100" onClick={() => setActiveTab('chatbot')}>
                    <div className="icon-box bg-light-purple text-purple mx-auto mb-3">
                      <FaRobot size={24} />
                    </div>
                    <h6 className="fw-bold">AI Chatbot</h6>
                    <p className="small text-muted mb-0">Campus Assistant</p>
                  </div>
                </Col>
                <Col md={4}>
                  <div className="module-shortcut p-3 rounded-3 border text-center cursor-pointer h-100" onClick={() => setActiveTab('mental-health')}>
                    <div className="icon-box bg-light-success text-success mx-auto mb-3">
                      <FaHeartbeat size={24} />
                    </div>
                    <h6 className="fw-bold">Mental Health</h6>
                    <p className="small text-muted mb-0">Support & Care</p>
                  </div>
                </Col>
                <Col md={4}>
                  <div className="module-shortcut p-3 rounded-3 border text-center cursor-pointer h-100" onClick={() => setActiveTab('career')}>
                    <div className="icon-box bg-light-warning text-warning mx-auto mb-3">
                      <FaBriefcase size={24} />
                    </div>
                    <h6 className="fw-bold">Career Path</h6>
                    <p className="small text-muted mb-0">Growth & Trends</p>
                  </div>
                </Col>
                <Col md={4}>
                  <div className="module-shortcut p-3 rounded-3 border text-center cursor-pointer h-100" onClick={() => setActiveTab('print')}>
                    <div className="icon-box bg-light-danger text-danger mx-auto mb-3">
                      <FaPrint size={24} />
                    </div>
                    <h6 className="fw-bold">Print Mgmt</h6>
                    <p className="small text-muted mb-0">Queue Status</p>
                  </div>
                </Col>
                <Col md={4}>
                  <div className="module-shortcut p-3 rounded-3 border text-center cursor-pointer h-100" onClick={() => setActiveTab('exam')}>
                    <div className="icon-box bg-light-info text-info mx-auto mb-3">
                      <FaFileAlt size={24} />
                    </div>
                    <h6 className="fw-bold">Exam Strategy</h6>
                    <p className="small text-muted mb-0">Study Planner</p>
                  </div>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>

        {/* Notifications / Side Panel */}
        <Col lg={4}>
          <Card className="border-0 shadow-sm h-100">
            <Card.Header className="bg-white border-0 pt-4 px-4 pb-0">
              <h5 className="fw-bold mb-0">Notifications</h5>
            </Card.Header>
            <Card.Body className="p-4">
              <ListGroup variant="flush">
                <ListGroup.Item className="border-0 px-0 py-3 d-flex gap-3">
                  <div className="notif-icon bg-light-primary rounded-circle p-2 flex-shrink-0">
                    <FaBell className="text-primary" />
                  </div>
                  <div>
                    <h6 className="mb-1 fw-bold text-dark">Exam Schedule Updated</h6>
                    <p className="mb-0 small text-muted">Finals timetable has been released. Check your portal.</p>
                    <small className="text-primary">2 hours ago</small>
                  </div>
                </ListGroup.Item>
                <ListGroup.Item className="border-0 px-0 py-3 d-flex gap-3">
                  <div className="notif-icon bg-light-success rounded-circle p-2 flex-shrink-0">
                    <FaBriefcase className="text-success" />
                  </div>
                  <div>
                    <h6 className="mb-1 fw-bold text-dark">New Internship Alert</h6>
                    <p className="mb-0 small text-muted">Google is hiring interns for Summer 2026.</p>
                    <small className="text-success">5 hours ago</small>
                  </div>
                </ListGroup.Item>
                <ListGroup.Item className="border-0 px-0 py-3 d-flex gap-3">
                  <div className="notif-icon bg-light-danger rounded-circle p-2 flex-shrink-0">
                    <FaCalendarAlt className="text-danger" />
                  </div>
                  <div>
                    <h6 className="mb-1 fw-bold text-dark">Assignment Due</h6>
                    <p className="mb-0 small text-muted">Submit 'AI Ethics' essay by tomorrow midnight.</p>
                    <small className="text-danger">1 day ago</small>
                  </div>
                </ListGroup.Item>
              </ListGroup>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default DashboardHome;
