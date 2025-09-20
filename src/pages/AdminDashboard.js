import React, { useState, useEffect } from "react";
import { Button, Row, Col, Card } from "react-bootstrap";
import { AdminSidebar } from "../components/AdminSidebar";
import { AdminOverview } from "../components/AdminOverview";
import { DataTable, SearchBox, AlertMessage } from "../components/CommonComponents";
import { AdminModals } from "../components/AdminModals";
import {
  fetchLecturers,
  addLecturer,
  updateLecturer,
  deleteLecturer,
  fetchStudents,
  addStudent,
  updateStudent,
  deleteStudent,
  fetchCourses,
  addCourse,
  updateCourse,
  deleteCourse,
  fetchModules,
  addModule,
  updateModule,
  deleteModule,
  assignLecturerToCourse,
  assignStudentToCourse
 
} from "../utils/dataUtils";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("overview");
  const [lecturers, setLecturers] = useState([]);
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [modules, setModules] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState("");
  const [editingItem, setEditingItem] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [alert, setAlert] = useState({ show: false, variant: "", message: "" });

  // Forms
  const [lecturerForm, setLecturerForm] = useState({ firstName: "", lastName: "", email: "", phoneNumber: "" });
  const [studentForm, setStudentForm] = useState({ firstName: "", lastName: "", email: "", gender: "", dateOfBirth: "", homeAddress: "", phoneNumber: "" });
  const [courseForm, setCourseForm] = useState({ courseName: "", courseCode: "", description: "", lecturerId: "" });
  const [moduleForm, setModuleForm] = useState({ moduleName: "", moduleCode: "", description: "", courseId: "" });
  const [assignmentForm, setAssignmentForm] = useState({ type: "lecturer", userId: "", courseId: "", moduleId: "" });

  // Fetch data
  useEffect(() => {
    fetchLecturers().then(setLecturers);
    fetchStudents().then(setStudents);
    fetchCourses().then(setCourses);
    fetchModules().then(setModules);
  }, []);

  const showAlert = (variant, message) => {
    setAlert({ show: true, variant, message });
    setTimeout(() => setAlert({ show: false, variant: "", message: "" }), 4000);
  };

  // Modal handler
  const handleShowModal = (type, item = null) => {
    setModalType(type);
    setEditingItem(item);
    setShowModal(true);
    if (item) {
      switch (type) {
        case "lecturer":
          setLecturerForm({ firstName: item.firstName, lastName: item.lastName, email: item.email, phoneNumber: item.phoneNumber || "" });
          break;
        case "student":
          setStudentForm({
            firstName: item.firstName,
            lastName: item.lastName,
            email: item.email,
            gender: item.gender || "",
            dateOfBirth: item.dateOfBirth || "",
            homeAddress: item.homeAddress || "",
            phoneNumber: item.phoneNumber || ""
          });
          break;
        case "course":
          setCourseForm(item);
          break;
        case "module":
          setModuleForm(item);
          break;
        default:
          break;
      }
    } else {
      setLecturerForm({ firstName: "", lastName: "", email: "", phoneNumber: "" });
      setStudentForm({ firstName: "", lastName: "", email: "", gender: "", dateOfBirth: "", homeAddress: "", phoneNumber: "" });
      setCourseForm({ courseName: "", courseCode: "", description: "", lecturerId: "" });
      setModuleForm({ moduleName: "", moduleCode: "", description: "", courseId: "" });
    }
  };

  // Submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      switch (modalType) {
        case "lecturer":
          if (editingItem) {
            await updateLecturer(editingItem.id, lecturerForm);
            showAlert("success", "Lecturer updated!");
          } else {
            await addLecturer(lecturerForm);
            showAlert("success", "Lecturer added!");
          }
          fetchLecturers().then(setLecturers);
          break;
        case "student":
          if (editingItem) {
            await updateStudent(editingItem.id, studentForm);
            showAlert("success", "Student updated!");
          } else {
            await addStudent(studentForm);
            showAlert("success", "Student added!");
          }
          fetchStudents().then(setStudents);
          break;
        case "course":
          if (editingItem) {
            await updateCourse(editingItem.id, courseForm);
            showAlert("success", "Course updated!");
          } else {
            await addCourse(courseForm);
            showAlert("success", "Course added!");
          }
          fetchCourses().then(setCourses);
          break;
        case "module":
          if (editingItem) {
            await updateModule(editingItem.id, moduleForm);
            showAlert("success", "Module updated!");
          } else {
            await addModule(moduleForm);
            showAlert("success", "Module added!");
          }
          fetchModules().then(setModules);
          break;
     
        default:
          break;
      }
    } catch (err) {
      console.error(err);
      showAlert("danger", "Operation failed! Check console for details.");
    }
    setShowModal(false);
  };

  // Delete handlers
  const handleLecturerDelete = async (lecturer) => {
    if (window.confirm(`Delete ${lecturer.firstName} ${lecturer.lastName}?`)) {
      await deleteLecturer(lecturer.id);
      fetchLecturers().then(setLecturers);
      showAlert("success", "Lecturer deleted!");
    }
  };
  const handleStudentDelete = async (student) => {
    if (window.confirm(`Delete ${student.firstName} ${student.lastName}?`)) {
      await deleteStudent(student.id);
      fetchStudents().then(setStudents);
      showAlert("success", "Student deleted!");
    }
  };
  const handleCourseDelete = async (course) => {
    if (window.confirm(`Delete ${course.courseName}?`)) {
      await deleteCourse(course.id);
      fetchCourses().then(setCourses);
      showAlert("success", "Course deleted!");
    }
  };
  const handleModuleDelete = async (module) => {
    if (window.confirm(`Delete ${module.moduleName}?`)) {
      await deleteModule(module.id);
      fetchModules().then(setModules);
      showAlert("success", "Module deleted!");
    }
  };

  // Search helpers
  const getFilteredLecturers = () => {
    if (!searchTerm) return lecturers;
    return lecturers.filter(
      (l) =>
        l.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        l.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        l.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
  };
  const getFilteredStudents = () => {
    if (!searchTerm) return students;
    return students.filter(
      (s) =>
        s.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
  };

  // Columns
  const lecturerColumns = [
    { key: "firstName", header: "First Name" },
    { key: "lastName", header: "Last Name" },
    { key: "email", header: "Email" },
    { key: "phoneNumber", header: "Phone" },
    { key: "lecturerNumber", header: "Lecturer Number" }
  ];
  const studentColumns = [
    { key: "firstName", header: "First Name" },
    { key: "lastName", header: "Last Name" },
    { key: "email", header: "Email" },
    { key: "gender", header: "Gender" },
    { key: "dateOfBirth", header: "Date of Birth" },
    { key: "homeAddress", header: "Home Address" },
    { key: "phoneNumber", header: "Phone" },
    { key: "studentNumber", header: "Student Number" }
  ];
  const courseColumns = [
    { key: "courseCode", header: "Code" },
    { key: "courseName", header: "Name" },
    { key: "description", header: "Description" }
  ];
  const moduleColumns = [
    { key: "moduleCode", header: "Code" },
    { key: "moduleName", header: "Name" },
    { key: "description", header: "Description" },
    {
      key: "courseId",
      header: "Course",
      render: (courseId) => {
        const course = courses.find((c) => c.id === courseId);
        return course ? course.courseName : "Unknown";
      }
    }
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };
  const handleAssignUsers = () => setActiveTab("assign");
  const handleListUsers = () => setActiveTab("list");

  const renderContent = () => {
    if (activeTab === "overview") {
      return (
        <AdminOverview
          lecturers={lecturers}
          students={students}
          courses={courses}
          modules={modules}
          onAssignUsers={handleAssignUsers}
          onListUsers={handleListUsers}
        />
      );
    }

    return (
      <div>
        {alert.show && (
          <AlertMessage
            variant={alert.variant}
            message={alert.message}
            onClose={() => setAlert({ show: false, variant: "", message: "" })}
          />
        )}

        {activeTab === "lecturers" && (
          <Card>
            <Card.Header className="d-flex justify-content-between align-items-center">
              <h4 className="mb-0">Manage Lecturers</h4>
              <Button variant="primary" onClick={() => handleShowModal("lecturer")}>
                Add Lecturer
              </Button>
            </Card.Header>
            <Card.Body>
              <SearchBox placeholder="Search lecturers by name or email." value={searchTerm} onChange={setSearchTerm} />
              <DataTable
                columns={lecturerColumns}
                data={getFilteredLecturers()}
                onEdit={(lecturer) => handleShowModal("lecturer", lecturer)}
                onDelete={handleLecturerDelete}
                emptyMessage="No lecturers found"
              />
            </Card.Body>
          </Card>
        )}

        {activeTab === "students" && (
          <Card>
            <Card.Header className="d-flex justify-content-between align-items-center">
              <h4 className="mb-0">Manage Students</h4>
              <Button variant="primary" onClick={() => handleShowModal("student")}>
                Add Student
              </Button>
            </Card.Header>
            <Card.Body>
              <SearchBox placeholder="Search students by name or email." value={searchTerm} onChange={setSearchTerm} />
              <DataTable
                columns={studentColumns}
                data={getFilteredStudents()}
                onEdit={(student) => handleShowModal("student", student)}
                onDelete={handleStudentDelete}
                emptyMessage="No students found"
              />
            </Card.Body>
          </Card>
        )}

        {activeTab === "courses" && (
          <Card>
            <Card.Header className="d-flex justify-content-between align-items-center">
              <h4 className="mb-0">Manage Courses</h4>
              <Button variant="primary" onClick={() => handleShowModal("course")}>
                Add Course
              </Button>
            </Card.Header>
            <Card.Body>
              <DataTable
                columns={courseColumns}
                data={courses}
                onEdit={(course) => handleShowModal("course", course)}
                onDelete={handleCourseDelete}
                emptyMessage="No courses found"
              />
            </Card.Body>
          </Card>
        )}

        {activeTab === "modules" && (
          <Card>
            <Card.Header className="d-flex justify-content-between align-items-center">
              <h4 className="mb-0">Manage Modules</h4>
              <Button variant="primary" onClick={() => handleShowModal("module")}>
                Add Module
              </Button>
            </Card.Header>
            <Card.Body>
              <DataTable
                columns={moduleColumns}
                data={modules}
                onEdit={(module) => handleShowModal("module", module)}
                onDelete={handleModuleDelete}
                emptyMessage="No modules found"
              />
            </Card.Body>
          </Card>
        )}

        {activeTab === "assign" && (
          <Card>
            <Card.Header className="d-flex justify-content-between align-items-center">
              <h4 className="mb-0">Assign users to Courses</h4>
              <Button variant="primary" onClick={() => handleShowModal("assignment")}>
                Make Assignment
              </Button>
            </Card.Header>
            <Card.Body>
              <p>Use the "Make Assignment" button to assign users to courses.</p>
            </Card.Body>
          </Card>
        )}

        {activeTab === "list" && (
          <Card>
            <Card.Header>
              <h4 className="mb-0">List of Users</h4>
            </Card.Header>
            <Card.Body>
              <DataTable
                columns={lecturerColumns}
                data={lecturers}
                onEdit={(lecturer) => handleShowModal("lecturer", lecturer)}
                onDelete={handleLecturerDelete}
                emptyMessage="No lecturers found"
              />
              <hr />
              <DataTable
                columns={studentColumns}
                data={students}
                onEdit={(student) => handleShowModal("student", student)}
                onDelete={handleStudentDelete}
                emptyMessage="No students found"
              />
            </Card.Body>
          </Card>
        )}
      </div>
    );
  };

  return (
    <Row>
      <Col md={2}>
        <AdminSidebar activeTab={activeTab} setActiveTab={setActiveTab} onLogout={handleLogout} />
      </Col>
      <Col md={10}>{renderContent()}</Col>
      <AdminModals
        showModal={showModal}
        modalType={modalType}
        editingItem={editingItem}
        setShowModal={setShowModal}
        handleSubmit={handleSubmit}
        lecturerForm={lecturerForm}
        setLecturerForm={setLecturerForm}
        studentForm={studentForm}
        setStudentForm={setStudentForm}
        courseForm={courseForm}
        setCourseForm={setCourseForm}
        moduleForm={moduleForm}
        setModuleForm={setModuleForm}
        assignmentForm={assignmentForm}
        setAssignmentForm={setAssignmentForm}
        courses={courses}
        lecturers={lecturers}
        students={students}
      />
    </Row>
  );
};

export default AdminDashboard;
