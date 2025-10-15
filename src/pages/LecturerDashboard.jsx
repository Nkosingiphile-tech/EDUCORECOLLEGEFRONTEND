import React, { useState, useEffect } from "react";
import { Card, Button, Form, Badge, Row, Col, InputGroup } from "react-bootstrap";
import { DataTable, FormModal, AlertMessage } from "../components/CommonComponents";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import ConfirmDialog from "../components/ConfirmDialog";

const API_BASE = "http://localhost:5026/api";

const LecturerDashboard = () => {
  const navigate = useNavigate();
  const [lecturerInfo, setLecturerInfo] = useState(null);
  const [assignedCourses, setAssignedCourses] = useState([]);
  const [selectedModule, setSelectedModule] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [alert, setAlert] = useState({ show: false, variant: "", message: "" });
  // 👇 Put this near the top, inside your component
   // 👇 Put this near the top, inside your component
  const [showConfirm, setShowConfirm] = useState(false);
  const [confirmTaskId, setConfirmTaskId] = useState(null);


  const [taskForm, setTaskForm] = useState({
    name: "",
    dueDate: "",
    totalMarks: "",
    description: "",
    moduleId: "",
  });

  const lecturerId = localStorage.getItem("lecturerId");
  const token = localStorage.getItem("token");

  // ---------------- Fetch lecturer info ----------------
  useEffect(() => {
    const fetchLecturerInfo = async () => {
      if (!lecturerId) return;
      try {
        const res = await axios.get(`${API_BASE}/Lecturer/lecturers/${lecturerId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setLecturerInfo(res.data);
      } catch {
        showAlert("danger", "Failed to fetch lecturer info.");
      }
    };
    fetchLecturerInfo();
  }, [lecturerId, token]);

  // ---------------- Fetch assigned courses and modules ----------------
  useEffect(() => {
    const fetchCourses = async () => {
      if (!lecturerId) return;
      try {
        const res = await axios.get(`${API_BASE}/Lecturer/courses/${lecturerId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        const coursesWithModules = await Promise.all(
          res.data.map(async (course) => {
            const modulesRes = await axios.get(
              `${API_BASE}/Lecturer/courses/${lecturerId}/${course.id}/modules`,
              { headers: { Authorization: `Bearer ${token}` } }
            );

            const modulesWithTasks = await Promise.all(
              modulesRes.data.map(async (module) => {
                const tasksRes = await axios.get(
                  `${API_BASE}/Lecturer/modules/${module.id}/tasks`,
                  { headers: { Authorization: `Bearer ${token}` } }
                );

                const pending = tasksRes.data.filter((t) => !t.status || t.status === "NotStarted").length;
                const inProgress = tasksRes.data.filter((t) => t.status === "InProgress").length;
                const complete = tasksRes.data.filter((t) => t.status === "Completed").length;

                return {
                  ...module,
                  courseName: course.courseName,
                  courseCode: course.courseCode,
                  taskCounts: { pending, inProgress, complete },
                };
              })
            );

            return { ...course, modules: modulesWithTasks };
          })
        );

        setAssignedCourses(coursesWithModules);
      } catch {
        showAlert("danger", "Failed to fetch courses or modules.");
      }
    };
    fetchCourses();
  }, [lecturerId, token]);

  // ---------------- Fetch tasks for selected module ----------------
  useEffect(() => {
    if (!selectedModule) return;
    const fetchTasks = async () => {
      try {
        const res = await axios.get(`${API_BASE}/Lecturer/modules/${selectedModule.id}/tasks`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setTasks(res.data);
      } catch {
        showAlert("danger", "Failed to fetch tasks.");
      }
    };
    fetchTasks();
  }, [selectedModule, token]);

  // ---------------- Helper ----------------
  const showAlert = (variant, message) => {
    setAlert({ show: true, variant, message });
    setTimeout(() => setAlert({ show: false, variant: "", message: "" }), 5000);
  };

  // ---------------- Handle create/update task ----------------
  const handleTaskSubmit = async (e) => {
    e.preventDefault();
    if (!taskForm.moduleId || !taskForm.name || !taskForm.dueDate) return;

    const payload = {
      taskName: taskForm.name,
      dueDate: taskForm.dueDate,
      description: taskForm.description,
      totalMarks: parseInt(taskForm.totalMarks) || 0,
    };

    try {
      if (editingTask) {
        // Edit task
        await axios.put(`${API_BASE}/Lecturer/tasks/${editingTask.id}`, payload, {
          headers: { Authorization: `Bearer ${token}` },
        });
        showAlert("success", "Task updated successfully!");
      } else {
        // Create task & assign to students automatically
        await axios.post(`${API_BASE}/Lecturer/modules/${taskForm.moduleId}/tasks`, payload, {
          headers: { Authorization: `Bearer ${token}` },
        });
        showAlert("success", "Task created successfully and assigned to students!");
      }

      setShowTaskModal(false);
      setEditingTask(null);
      setTaskForm({ name: "", dueDate: "", totalMarks: "", description: "", moduleId: "" });

      if (selectedModule) {
        const res = await axios.get(`${API_BASE}/Lecturer/modules/${selectedModule.id}/tasks`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setTasks(res.data);
      }
    } catch {
      showAlert("danger", "Failed to save task.");
    }
  };

  // ---------------- Delete task ----------------

  const handleDeleteTask = (taskId) => {
  setConfirmTaskId(taskId);
  setShowConfirm(true);
};

  const handleConfirmDeleteTask = async () => {
  try {
    await axios.delete(`${API_BASE}/Lecturer/tasks/${confirmTaskId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    setTasks((prev) => prev.filter((t) => t.id !== confirmTaskId));
    showAlert("success", "Task deleted successfully!");
  } catch {
    showAlert("danger", "Failed to delete task.");
  }
  setShowConfirm(false);
};


  // ---------------- Edit task ----------------
  const handleEditTask = (task) => {
    setEditingTask(task);
    setTaskForm({
      name: task.taskName,
      dueDate: task.dueDate.split("T")[0],
      totalMarks: task.totalMarks || "",
      description: task.description || "",
      moduleId: selectedModule?.id || "",
    });
    setShowTaskModal(true);
  };

  // ---------------- Logout ----------------
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("lecturerId");
    navigate("/");
  };

  // ---------------- Helpers ----------------
  const getAllModules = () =>
    assignedCourses.flatMap((course) =>
      (course.modules || []).map((m) => ({
        ...m,
        courseName: course.courseName,
        courseCode: course.courseCode,
      }))
    );

  // ---------------- Table columns ----------------
  const moduleColumns = [
    { key: "moduleCode", header: "Module Code" },
    { key: "moduleName", header: "Module Name" },
    { key: "description", header: "Description" },
    { key: "courseName", header: "Course Name" },
    {
      key: "tasks",
      header: "Tasks",
      render: (_, module) => (
        <div>
          <Badge bg="secondary" className="me-1">
            P:{module.taskCounts?.pending || 0}
          </Badge>
          <Badge bg="warning" className="me-1">
            IP:{module.taskCounts?.inProgress || 0}
          </Badge>
          <Badge bg="success">C:{module.taskCounts?.complete || 0}</Badge>
        </div>
      ),
    },
  ];

  const taskColumns = [
    { key: "taskName", header: "Task Name" },
    { key: "description", header: "Description" },
    {
      key: "dueDate",
      header: "Due Date",
      render: (date) => new Date(date).toLocaleDateString(),
    },
    { key: "totalMarks", header: "Total Marks" },
  ];

  // ---------------- JSX ----------------
  return (
    <div className="d-flex">
      {/* Sidebar */}
      <div className="bg-light border-end sticky-top" style={{ width: "250px", minHeight: "100vh" }}>
        <div className="p-3 border-bottom text-center">
          <h5 className="text-primary mb-1">Educore College</h5>
          <small className="text-muted">Lecturer Portal</small>
        </div>

        {lecturerInfo && (
          <div className="p-3 border-bottom text-center">
            <img src="/images/lecturer.png" alt="Lecturer" className="rounded-circle mb-2" width={60} height={60} />
            <h6>
              {lecturerInfo.firstName} {lecturerInfo.lastName}
            </h6>
            <small className="text-muted">{lecturerInfo.email}</small>
          </div>
        )}

        <div className="p-3 mt-auto">
          <Button variant="outline-danger" className="w-100" onClick={handleLogout}>
            Logout
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-grow-1 p-4">
        {alert.show && <AlertMessage variant={alert.variant} message={alert.message} onClose={() => setAlert({ show: false })} />}

        <h2>Lecturer Dashboard</h2>
        <p className="text-muted">Manage your assigned modules and create quizzes/tasks.</p>

        {/* ---------------- Assigned Modules ---------------- */}
        <Card className="mb-4 shadow-sm">
          <Card.Header className="bg-info text-white">
            <h5>Assigned Modules</h5>
          </Card.Header>
          <Card.Body>
            {assignedCourses.length === 0 ? (
              <p className="text-muted">No modules assigned yet.</p>
            ) : (
              <DataTable
                columns={moduleColumns}
                data={assignedCourses.flatMap(course => course.modules)}
                showActions={false}
              />
            )}
          </Card.Body>
        </Card>

        {/* ---------------- Task Management ---------------- */}
        <Card className="shadow-sm">
          <Card.Header className="d-flex justify-content-between align-items-center bg-success text-white">
            <h5 className="mb-0">Module Tasks / Quizzes</h5>
            <Button
              variant="light"
              onClick={() => {
                if (getAllModules().length === 0) return showAlert("warning", "No modules available");
                setShowTaskModal(true);
              }}
            >
              {editingTask ? "Edit Task" : "Create Task"}
            </Button>
          </Card.Header>

          <Card.Body>
            <Form.Group className="mb-3">
              <Form.Label>Select Module to View Tasks</Form.Label>
              <Form.Select
                value={selectedModule?.id || ""}
                onChange={(e) => {
                  const module = getAllModules().find((m) => m.id === e.target.value);
                  setSelectedModule(module || null);
                }}
              >
                <option value="">Select Module</option>
                {getAllModules().map((module) => (
                  <option key={module.id} value={module.id}>
                    {module.moduleName} - {module.courseName}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>

            {selectedModule && (
              <>
                {tasks.length === 0 ? (
                  <p className="text-muted">No tasks created for this module.</p>
                ) : (
                  <DataTable
                    columns={taskColumns}
                    data={tasks}
                    emptyMessage="No tasks for this module"
                    onEdit={handleEditTask}
                    onDelete={(task) => handleDeleteTask(task.id)}
                  />
                )}
              </>
            )}
          </Card.Body>
        </Card>

        {/* Task Modal */}
        <FormModal
          show={showTaskModal}
          onHide={() => {
            setShowTaskModal(false);
            setEditingTask(null);
          }}
          title={editingTask ? "Edit Task" : "Create New Task / Quiz"}
          onSubmit={handleTaskSubmit}
        >
          <Form.Group className="mb-3">
            <Form.Label>Task / Quiz Name</Form.Label>
            <Form.Control
              type="text"
              value={taskForm.name}
              onChange={(e) => setTaskForm({ ...taskForm, name: e.target.value })}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Description</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              value={taskForm.description}
              onChange={(e) => setTaskForm({ ...taskForm, description: e.target.value })}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Total Marks</Form.Label>
            <Form.Control
              type="number"
              value={taskForm.totalMarks}
              onChange={(e) => setTaskForm({ ...taskForm, totalMarks: e.target.value })}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Due Date</Form.Label>
            <Form.Control
              type="date"
              value={taskForm.dueDate}
              onChange={(e) => setTaskForm({ ...taskForm, dueDate: e.target.value })}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Module</Form.Label>
            <Form.Select
              value={taskForm.moduleId}
              onChange={(e) => setTaskForm({ ...taskForm, moduleId: e.target.value })}
              required
            >
              <option value="">Select Module</option>
              {getAllModules().map((module) => (
                <option key={module.id} value={module.id}>
                  {module.moduleName} - {module.courseName}
                </option>
              ))}
            </Form.Select>
          </Form.Group>
        </FormModal>
      </div>
      <ConfirmDialog
        show={showConfirm}
        title="Delete Task"
        message="Are you sure you want to delete this task?"
        onConfirm={handleConfirmDeleteTask}
        onCancel={() => setShowConfirm(false)}
      />

    </div>
    
  );
};

export default LecturerDashboard;
