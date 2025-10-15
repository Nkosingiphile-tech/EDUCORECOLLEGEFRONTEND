import React, { useState, useEffect } from "react";
import { Card, Row, Col, Button, Form, Badge } from "react-bootstrap";
import { DataTable, AlertMessage } from "../components/CommonComponents";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./StudentDashboard.css";

const API_BASE = "http://localhost:5026/api";

const StudentDashboard = () => {
  const navigate = useNavigate();
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [studentModules, setStudentModules] = useState([]);
  const [selectedModule, setSelectedModule] = useState(null);
  const [studentInfo, setStudentInfo] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [statusFilter, setStatusFilter] = useState("all");
  const [alert, setAlert] = useState({ show: false, variant: "", message: "" });

  const studentId = localStorage.getItem("studentId");
  const token = localStorage.getItem("token");

  // Fetch student info
  useEffect(() => {
    if (!studentId) return;
    axios.get(`${API_BASE}/student/students/${studentId}`, { headers: { Authorization: `Bearer ${token}` }})
      .then(res => setStudentInfo(res.data))
      .catch(() => setAlert({ show: true, variant: "danger", message: "Failed to fetch student info." }));
  }, [studentId, token]);

  // Fetch enrolled courses
  useEffect(() => {
    if (!studentId) return;
    axios.get(`${API_BASE}/student/${studentId}/courses`, { headers: { Authorization: `Bearer ${token}` }})
      .then(res => setEnrolledCourses(res.data))
      .catch(() => setAlert({ show: true, variant: "danger", message: "Failed to fetch courses." }));
  }, [studentId, token]);

  // Fetch student modules
  useEffect(() => {
    if (!studentId) return;
    axios.get(`${API_BASE}/student/${studentId}/modules`, { headers: { Authorization: `Bearer ${token}` }})
      .then(res => setStudentModules(res.data || []))
      .catch(() => setAlert({ show: true, variant: "danger", message: "Failed to fetch modules." }));
  }, [studentId, token]);

  // Fetch tasks for selected module
  useEffect(() => {
    if (!selectedModule) return;
    axios.get(`${API_BASE}/student/${studentId}/tasks?moduleId=${selectedModule.id}`, { headers: { Authorization: `Bearer ${token}` }})
      .then(res => setTasks(res.data))
      .catch(() => setAlert({ show: true, variant: "danger", message: "Failed to fetch tasks." }));
  }, [selectedModule, studentId, token]);

  // Filter tasks by status
  // Filter tasks by status
useEffect(() => {
  if (statusFilter === "all") {
    setFilteredTasks(tasks);
  } else {
    setFilteredTasks(tasks.filter(task => task.status === statusFilter));
  }
}, [tasks, statusFilter]);


  // Update task status
  const handleStatusUpdate = async (taskId, newStatus) => {
    try {
      await axios.put(`${API_BASE}/student/${studentId}/tasks/${taskId}/status`, { status: newStatus }, {
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" }
      });
      setTasks(tasks.map(task => task.taskId === taskId ? { ...task, status: newStatus } : task));
      setAlert({ show: true, variant: "success", message: "Task status updated!" });
      setTimeout(() => setAlert({ show: false }), 3000);
    } catch {
      setAlert({ show: true, variant: "danger", message: "Failed to update task status." });
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("studentId");
    navigate('/');
  };

  // Table columns (hide TaskId)
  const courseColumns = [
    { key: 'courseCode', header: 'Course Code' },
    { key: 'courseName', header: 'Course Name' },
    { key: 'description', header: 'Description' }
  ];
  const moduleColumns = [
    { key: 'moduleCode', header: 'Module Code' },
    { key: 'moduleName', header: 'Module Name' },
    { key: 'description', header: 'Description' }
  ];
 const taskColumns = [
  { key: 'taskName', header: 'Task Name' },
  { 
    key: 'dueDate', 
    header: 'Due Date', 
    render: date => date ? new Date(date).toLocaleDateString() : "No Date"
  },
  {
    key: 'status',
    header: 'Status',
    render: (status, task) => (
      <div className="d-flex align-items-center gap-2">
        <Badge bg={
          status === 'Completed' ? 'success' :
          status === 'InProgress' ? 'warning' :
          'secondary'
        }>
          {status}
        </Badge>
        <Form.Select
          size="sm"
          style={{ width: 'auto' }}
          value={status}
          onChange={(e) => handleStatusUpdate(task.taskId, e.target.value)}
        >
          <option value="NotStarted">Not Started</option>
          <option value="InProgress">In Progress</option>
          <option value="Completed">Completed</option>
        </Form.Select>
      </div>
    )
  }
];



  return (
    <div className="d-flex student-dashboard">
      {/* Sidebar */}
      <div className="bg-light border-end sidebar">
        <div className="p-3 border-bottom d-flex align-items-center">
          <img src="/images/educore-logo.png" alt="Logo" width="40" height="40" className="me-2" />
          <div>
            <h6 className="mb-0 text-primary">Educore College</h6>
            <small className="text-muted">Student Portal</small>
          </div>
        </div>
        <div className="p-3 d-flex align-items-center mb-3">
          <img src="/images/student.png" alt="Student" width="40" height="40" className="rounded-circle me-3" />
          <div>
            <h6 className="mb-0">Student</h6>
            <small className="text-muted">{studentInfo ? `${studentInfo.firstName} ${studentInfo.lastName}` : "Loading..."}</small>
          </div>
        </div>
        <div className="p-3 border-top mt-auto">
          <Button variant="outline-danger" className="w-100" onClick={handleLogout}>Logout</Button>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-grow-1 p-4">
        {alert.show && <AlertMessage variant={alert.variant} message={alert.message} onClose={() => setAlert({ show: false })} />}

        <h2 className="mb-2">Student Dashboard</h2>
        <p className="text-muted mb-4">View your enrolled courses, modules, and manage your tasks.</p>

        {/* Courses & Modules */}
        <Row className="mb-4">
          <Col md={6}>
            <Card className="card-hover mb-3 shadow-sm">
              <Card.Header className="bg-primary text-white"><h5 className="mb-0">My Enrolled Courses</h5></Card.Header>
              <Card.Body>
                {enrolledCourses.length === 0 ? <p className="text-muted">No courses enrolled yet.</p> :
                  <DataTable columns={courseColumns} data={enrolledCourses} showActions={false} emptyMessage="No courses enrolled"/>}
              </Card.Body>
            </Card>
          </Col>
          <Col md={6}>
            <Card className="card-hover mb-3 shadow-sm">
              <Card.Header className="bg-info text-white"><h5 className="mb-0">My Modules</h5></Card.Header>
              <Card.Body>
                {studentModules.length === 0 ? <p className="text-muted">No modules assigned yet.</p> :
                  <DataTable columns={moduleColumns} data={studentModules} onView={setSelectedModule} showActions={true} emptyMessage="No modules found"/>}
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Tasks */}
        <Row>
          <Col md={12}>
            <Card className="card-hover shadow-sm">
              <Card.Header className="d-flex justify-content-between align-items-center bg-secondary text-white">
                <h5 className="mb-0">{selectedModule ? `Tasks for ${selectedModule.moduleName}` : 'Tasks'}</h5>
                {selectedModule && (
                  <div className="d-flex align-items-center gap-2">
                    <Form.Label className="mb-0 text-white">Filter by status:</Form.Label>
                    <Form.Select size="sm" style={{ width: 'auto' }} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                      <option value="all">All Tasks</option>
                      <option value="NotStarted">Not Started</option>
                      <option value="InProgress">In Progress</option>
                      <option value="Completed">Completed</option>
                    </Form.Select>
                  </div>
                )}
              </Card.Header>
              <Card.Body>
                {selectedModule ? <DataTable columns={taskColumns} data={filteredTasks} showActions={false} emptyMessage="No tasks available"/> :
                  <p className="text-muted">Select a module to view tasks.</p>}
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default StudentDashboard;
