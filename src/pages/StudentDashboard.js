import React, { useState, useEffect } from "react";
import { Card, Row, Col, Button, Form, Badge } from "react-bootstrap";
import { DataTable, AlertMessage } from "../components/CommonComponents";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const API_BASE = "http://localhost:5000/api";

const StudentDashboard = () => {
  const navigate = useNavigate();
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [selectedModule, setSelectedModule] = useState(null);
  const [modules, setModules] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [statusFilter, setStatusFilter] = useState("all");
  const [alert, setAlert] = useState({ show: false, variant: "", message: "" });

  // Get studentId from localStorage (set this after login)
  const studentId = localStorage.getItem("studentId");

  // Fetch enrolled courses for student
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(`${API_BASE}/student/${studentId}/courses`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setEnrolledCourses(res.data);
      } catch (err) {
        setAlert({ show: true, variant: "danger", message: "Failed to fetch courses." });
      }
    };
    if (studentId) fetchCourses();
  }, [studentId]);

  // Fetch modules for selected course
  useEffect(() => {
    const fetchModules = async () => {
      if (selectedCourse) {
        try {
          const token = localStorage.getItem("token");
          const res = await axios.get(`${API_BASE}/admin/courses/${selectedCourse.id}`, {
            headers: { Authorization: `Bearer ${token}` }
          });
          setModules(res.data.modules || []);
          setSelectedModule(null);
        } catch (err) {
          setAlert({ show: true, variant: "danger", message: "Failed to fetch modules." });
        }
      }
    };
    fetchModules();
  }, [selectedCourse]);

  // Fetch tasks for selected module
  useEffect(() => {
    const fetchTasks = async () => {
      if (selectedModule) {
        try {
          const token = localStorage.getItem("token");
          const res = await axios.get(`${API_BASE}/student/${studentId}/tasks`, {
            headers: { Authorization: `Bearer ${token}` }
          });
          // Filter tasks for selected module
          const moduleTasks = res.data.filter(task => task.ModuleName === selectedModule.name || task.ModuleName === selectedModule.moduleName);
          setTasks(moduleTasks);
        } catch (err) {
          setAlert({ show: true, variant: "danger", message: "Failed to fetch tasks." });
        }
      }
    };
    fetchTasks();
  }, [selectedModule, studentId]);

  // Filter tasks by status
  useEffect(() => {
    if (statusFilter === "all") {
      setFilteredTasks(tasks);
    } else {
      setFilteredTasks(tasks.filter(task => task.Status === statusFilter || task.status === statusFilter));
    }
  }, [tasks, statusFilter]);

  const showAlert = (variant, message) => {
    setAlert({ show: true, variant, message });
    setTimeout(() => setAlert({ show: false, variant: "", message: "" }), 5000);
  };

  // Update task status
  const handleStatusUpdate = async (taskId, newStatus) => {
    try {
      const token = localStorage.getItem("token");
      await axios.put(`${API_BASE}/student/${studentId}/tasks/${taskId}/status`, newStatus, {
        headers: { Authorization: `Bearer ${token}` },
        // If your backend expects JSON: { status: newStatus }
      });
      setTasks(tasks.map(task =>
        task.TaskId === taskId || task.taskId === taskId
          ? { ...task, Status: newStatus, status: newStatus }
          : task
      ));
      showAlert("success", "Task status updated successfully!");
    } catch (err) {
      showAlert("danger", "Failed to update task status.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("studentId");
    navigate('/');
  };

  const courseColumns = [
    { key: 'courseCode', header: 'Course Code' },
    { key: 'courseName', header: 'Course Name' },
    { key: 'description', header: 'Description' },
    {
      key: 'modules',
      header: 'Modules',
      render: (modules) => modules ? modules.length : 0
    }
  ];

  const moduleColumns = [
    { key: 'moduleCode', header: 'Module Code' },
    { key: 'moduleName', header: 'Module Name' },
    { key: 'description', header: 'Description' }
  ];

  const taskColumns = [
    { key: 'TaskId', header: 'Task ID' },
    { key: 'TaskName', header: 'Task Name' },
    {
      key: 'DueDate',
      header: 'Due Date',
      render: (date) => new Date(date).toLocaleDateString()
    },
    {
      key: 'Status',
      header: 'Status',
      render: (status, task) => (
        <div className="d-flex align-items-center gap-2">
          <Badge bg={
            status === 'Complete' ? 'success' :
              status === 'In Progress' ? 'warning' : 'secondary'
          }>
            {status}
          </Badge>
          <Form.Select
            size="sm"
            style={{ width: 'auto' }}
            value={status}
            onChange={(e) => handleStatusUpdate(task.TaskId || task.taskId, e.target.value)}
          >
            <option value="Not Started">Not Started</option>
            <option value="In Progress">In Progress</option>
            <option value="Complete">Complete</option>
          </Form.Select>
        </div>
      )
    }
  ];

  const getTaskStats = () => {
    const total = tasks.length;
    const notStarted = tasks.filter(task => (task.Status || task.status) === 'Not Started').length;
    const inProgress = tasks.filter(task => (task.Status || task.status) === 'In Progress').length;
    const complete = tasks.filter(task => (task.Status || task.status) === 'Complete').length;
    return { total, notStarted, inProgress, complete };
  };

  const stats = getTaskStats();

  return (
    <div className="d-flex">
      {/* Sidebar */}
      <div className="bg-light border-end sticky-top" style={{ width: '250px', minHeight: '100vh' }}>
        <div className="p-3 border-bottom">
          <div className="d-flex align-items-center">
            <img
              src="/images/educore-logo.png"
              alt="Educore College Logo"
              width="40"
              height="40"
              className="me-2"
            />
            <div>
              <h6 className="mb-0 text-primary">Educore College</h6>
              <small className="text-muted">Student Portal</small>
            </div>
          </div>
        </div>

        <div className="p-3">
          <div className="d-flex align-items-center mb-3">
            <img
              src="/images/student.png"
              alt="Student"
              width="40"
              height="40"
              className="rounded-circle me-3"
            />
            <div>
              <h6 className="mb-0">Student</h6>
              <small className="text-muted">Lusanda Ndlovu</small>
            </div>
          </div>
        </div>

        <div className="p-3 border-top mt-auto">
          <Button
            variant="outline-danger"
            className="w-100"
            onClick={handleLogout}
          >
            Logout
          </Button>
        </div>
      </div>

      {/* main content */}
      <div className="flex-grow-1 p-4">
        {alert.show && (
          <AlertMessage
            variant={alert.variant}
            message={alert.message}
            onClose={() => setAlert({ show: false, variant: "", message: "" })}
          />
        )}

        <h2>Student Dashboard</h2>
        <p className="text-muted">View your enrolled courses, modules, and manage your tasks.</p>

        {/* task statistics @ the top, only pop when clicked*/}
        {selectedModule && (
          <Row className="mb-4">
            <Col md={3}>
              <Card className="text-center">
                <Card.Body>
                  <h5 className="text-primary">{stats.total}</h5>
                  <p className="mb-0">Total Tasks</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3}>
              <Card className="text-center">
                <Card.Body>
                  <h5 className="text-secondary">{stats.notStarted}</h5>
                  <p className="mb-0">Not Started</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3}>
              <Card className="text-center">
                <Card.Body>
                  <h5 className="text-warning">{stats.inProgress}</h5>
                  <p className="mb-0">In Progress</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3}>
              <Card className="text-center">
                <Card.Body>
                  <h5 className="text-success">{stats.complete}</h5>
                  <p className="mb-0">Complete</p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        )}

        <Row>
          <Col md={6}>
            <Card className="mb-4">
              <Card.Header>
                <h4 className="mb-0">My Enrolled Courses</h4>
              </Card.Header>
              <Card.Body>
                {enrolledCourses.length === 0 ? (
                  <p className="text-muted">No courses enrolled yet.</p>
                ) : (
                  <DataTable
                    columns={courseColumns}
                    data={enrolledCourses}
                    onView={(course) => setSelectedCourse(course)}
                    showActions={true}
                    emptyMessage="No courses enrolled"
                  />
                )}
              </Card.Body>
            </Card>
          </Col>

          <Col md={6}>
            <Card className="mb-4">
              <Card.Header>
                <h4 className="mb-0">Course Modules</h4>
              </Card.Header>
              <Card.Body>
                {selectedCourse ? (
                  <>
                    <h5>{selectedCourse.courseName || selectedCourse.name}</h5>
                    <DataTable
                      columns={moduleColumns}
                      data={modules}
                      onView={(module) => setSelectedModule(module)}
                      showActions={true}
                      emptyMessage="No modules found for this course"
                    />
                  </>
                ) : (
                  <p className="text-muted">Select a course to view its modules.</p>
                )}
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Row>
          <Col md={12}>
            <Card>
              <Card.Header className="d-flex justify-content-between align-items-center">
                <h4 className="mb-0">
                  {selectedModule ? `Tasks for ${selectedModule.moduleName || selectedModule.name}` : 'Tasks'}
                </h4>
                {selectedModule && (
                  <div className="d-flex align-items-center gap-2">
                    <Form.Label className="mb-0">Filter by status:</Form.Label>
                    <Form.Select
                      size="sm"
                      style={{ width: 'auto' }}
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                    >
                      <option value="all">All Tasks</option>
                      <option value="Not Started">Not Started</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Complete">Complete</option>
                    </Form.Select>
                  </div>
                )}
              </Card.Header>
              <Card.Body>
                {selectedModule ? (
                  <>
                    <p className="text-muted mb-3">
                      Showing {filteredTasks.length} of {tasks.length} tasks
                    </p>
                    <DataTable
                      columns={taskColumns}
                      data={filteredTasks}
                      showActions={false}
                      emptyMessage="No tasks available for this module"
                    />
                  </>
                ) : (
                  <p className="text-muted">Select a module to view and manage tasks.</p>
                )}
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default StudentDashboard;