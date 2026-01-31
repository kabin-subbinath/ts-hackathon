import { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Row, Col, Nav, Navbar, Button, Badge, Offcanvas } from 'react-bootstrap';
import { FaGraduationCap, FaSignOutAlt, FaBars, FaBell, FaSearch, FaUserCircle } from 'react-icons/fa';
import './App.css'
import Login from './components/Login'
import Signup from './components/Signup'
import DashboardHome from './components/DashboardHome'
import PlacementModule from './components/PlacementModule'
import ChatbotModule from './components/ChatbotModule'
import MentalHealthModule from './components/MentalHealthModule'
import CareerModule from './components/CareerModule'
import PrintModule from './components/PrintModule'
import ExamModule from './components/ExamModule'

const MODULE_CONFIG = {
  'dashboard': {
    id: 'dashboard',
    title: "Dashboard",
    desc: "Overview",
    icon: "🏠"
  },
  'placement': {
    id: 'placement',
    title: "Placement",
    desc: "Jobs & Internships",
    icon: "🤝"
  },
  'chatbot': {
    id: 'chatbot',
    title: "AI Chatbot",
    desc: "Assistant",
    icon: "🤖"
  },
  'mental-health': {
    id: 'mental-health',
    title: "Mental Health",
    desc: "Support",
    icon: "🧘"
  },
  'career': {
    id: 'career',
    title: "Career Path",
    desc: "Insights",
    icon: "📈"
  },
  'print': {
    id: 'print',
    title: "Print Mgmt",
    desc: "Services",
    icon: "🖨️"
  },
  'exam': {
    id: 'exam',
    title: "Exam Planner",
    desc: "Strategy",
    icon: "📝"
  }
};

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authView, setAuthView] = useState('login');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showSidebar, setShowSidebar] = useState(false);

  const handleClose = () => setShowSidebar(false);
  const handleShow = () => setShowSidebar(true);

  if (!isAuthenticated) {
    return authView === 'login' 
      ? <Login onLogin={() => setIsAuthenticated(true)} onSwitchToSignup={() => setAuthView('signup')} />
      : <Signup onSignup={() => setIsAuthenticated(true)} onSwitchToLogin={() => setAuthView('login')} />;
  }

  const SidebarContent = () => (
    <div className="d-flex flex-column h-100 sidebar-gradient text-white p-3">
      <div className="d-flex align-items-center mb-4 px-2 brand-header">
        <div className="bg-white text-primary rounded-circle p-2 me-3 shadow-sm d-flex align-items-center justify-content-center" style={{width: '40px', height: '40px'}}>
          <FaGraduationCap size={20} />
        </div>
        <div>
          <h5 className="mb-0 fw-bold">Site Squad</h5>
          <small className="text-white-50">Campus AI</small>
        </div>
      </div>

      <Nav className="flex-column gap-2 flex-grow-1">
        {Object.values(MODULE_CONFIG).map((module) => (
          <Nav.Link 
            key={module.id}
            active={activeTab === module.id}
            onClick={() => {
              setActiveTab(module.id);
              handleClose(); // Close on mobile
            }}
            className={`d-flex align-items-center px-3 py-2 rounded-3 transition-all ${activeTab === module.id ? 'bg-white text-primary shadow-sm fw-bold' : 'text-white-50 hover-white'}`}
          >
            <span className="me-3 fs-5">{module.icon}</span>
            <span>{module.title}</span>
          </Nav.Link>
        ))}
      </Nav>

      <div className="mt-auto border-top border-white-10 pt-3">
        <div className="d-flex align-items-center px-2 mb-3">
          <div className="me-3 position-relative">
            <div className="bg-white-20 rounded-circle p-1">
              <FaUserCircle size={32} />
            </div>
            <span className="position-absolute bottom-0 end-0 bg-success border border-dark rounded-circle p-1"></span>
          </div>
          <div className="overflow-hidden">
            <h6 className="mb-0 text-truncate">Student User</h6>
            <small className="text-white-50">ID: 2025001</small>
          </div>
        </div>
        <Button variant="outline-light" size="sm" className="w-100 d-flex align-items-center justify-content-center gap-2 logout-hover" onClick={() => setIsAuthenticated(false)}>
          <FaSignOutAlt /> Sign Out
        </Button>
      </div>
    </div>
  );

  return (
    <div className="d-flex vh-100 bg-light overflow-hidden computer-view">
      {/* Desktop Sidebar */}
      <div className="d-none d-lg-block shadow-lg" style={{ width: '280px', zIndex: 1000 }}>
        <SidebarContent />
      </div>

      {/* Mobile Offcanvas Sidebar */}
      <Offcanvas show={showSidebar} onHide={handleClose} className="bg-dark text-white" style={{ maxWidth: '280px' }}>
        <Offcanvas.Body className="p-0">
          <SidebarContent />
        </Offcanvas.Body>
      </Offcanvas>

      {/* Main Content */}
      <div className="flex-grow-1 d-flex flex-column h-100 overflow-hidden position-relative">
        {/* Top Navbar */}
        <Navbar bg="white" className="shadow-sm px-4 py-3 justify-content-between z-index-100">
          <div className="d-flex align-items-center">
            <Button variant="link" className="d-lg-none text-dark me-3 p-0" onClick={handleShow}>
              <FaBars size={24} />
            </Button>
            <h4 className="mb-0 fw-bold text-dark d-none d-md-block">{MODULE_CONFIG[activeTab].title}</h4>
          </div>

          <div className="d-flex align-items-center gap-4">
            <div className="position-relative d-none d-md-block">
              <FaSearch className="text-muted position-absolute top-50 start-0 translate-middle-y ms-3" />
              <input type="text" className="form-control bg-light border-0 ps-5 rounded-pill" placeholder="Search..." style={{width: '250px'}} />
            </div>
            <div className="position-relative cursor-pointer">
              <FaBell size={20} className="text-muted" />
              <Badge bg="danger" pill className="position-absolute top-0 start-100 translate-middle p-1 border border-light rounded-circle">
                <span className="visually-hidden">New alerts</span>
              </Badge>
            </div>
          </div>
        </Navbar>

        {/* Content Area */}
        <main className="flex-grow-1 overflow-auto p-4 bg-light-gray position-relative custom-scrollbar">
          <Container fluid className="h-100 p-0">
            <div className="fade-in-up h-100">
              {activeTab === 'dashboard' && <DashboardHome setActiveTab={setActiveTab} />}
              {activeTab !== 'dashboard' && (
                <div className="bg-white rounded-4 shadow-sm p-4 h-100 border border-light">
                   {activeTab === 'placement' && <PlacementModule />}
                   {activeTab === 'chatbot' && <ChatbotModule />}
                   {activeTab === 'mental-health' && <MentalHealthModule />}
                   {activeTab === 'career' && <CareerModule />}
                   {activeTab === 'print' && <PrintModule />}
                   {activeTab === 'exam' && <ExamModule />}
                </div>
              )}
            </div>
          </Container>
        </main>
      </div>
    </div>
  )
}

export default App
