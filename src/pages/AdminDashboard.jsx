import React, { useState, useEffect } from "react";
import { Button, Row, Col, Card } from "react-bootstrap";
import { AdminSidebar } from "../components/AdminSidebar";
import { AdminOverview } from "../components/AdminOverview";
import { DataTable, SearchBox, AlertMessage } from "../components/CommonComponents";
import { AdminModals } from "../components/AdminModals";
import ConfirmDialog from "../components/ConfirmDialog";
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
  assignStudentToCourse,
  assignLecturerToModule,
  assignStudentToModule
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
const [showConfirm, setShowConfirm] = useState(false);
const [confirmData, setConfirmData] = useState({}); // { type, item }

  // Forms
  const [lecturerForm, setLecturerForm] = useState({ firstName: "", lastName: "", email: "", phoneNumber: "" });
  const [studentForm, setStudentForm] = useState({ firstName: "", lastName: "", email: "", gender: "", dateOfBirth: "", homeAddress: "", phoneNumber: "" });
  const [courseForm, setCourseForm] = useState({ courseName: "", courseCode: "", description: "" });
  const [moduleForm, setModuleForm] = useState({ moduleName: "", moduleCode: "", description: "", courseId: "" });
  const [assignmentForm, setAssignmentForm] = useState({ type: "lecturer", userId: "", courseId: "", moduleId: "" });
  const [moduleAssignmentForm, setModuleAssignmentForm] = useState({ type: "lecturer", userId: "", courseId: "", moduleIds: [] });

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

    switch (type) {
      case "lecturer":
        setLecturerForm(item ? { firstName: item.firstName, lastName: item.lastName, email: item.email, phoneNumber: item.phoneNumber || "" } : { firstName: "", lastName: "", email: "", phoneNumber: "" });
        break;
      case "student":
        setStudentForm(item ? {
          firstName: item.firstName,
          lastName: item.lastName,
          email: item.email,
          gender: item.gender || "",
          dateOfBirth: item.dateOfBirth || "",
          homeAddress: item.homeAddress || "",
          phoneNumber: item.phoneNumber || ""
        } : { firstName: "", lastName: "", email: "", gender: "", dateOfBirth: "", homeAddress: "", phoneNumber: "" });
        break;
      case "course":
        setCourseForm(item || { courseName: "", courseCode: "", description: "" });
        break;
      case "module":
        setModuleForm(item || { moduleName: "", moduleCode: "", description: "", courseId: "" });
        break;
      case "assignment":
        setAssignmentForm({ type: "lecturer", userId: "", courseId: "", moduleId: "" });
        break;
      case "moduleAssignment":
        setModuleAssignmentForm({ type: "lecturer", userId: "", courseId: "", moduleIds: [] });
        break;
      default:
        break;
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

      case "assignment":
        if (!assignmentForm.userId || !assignmentForm.courseId) {
          showAlert("danger", "Please select a user and a course.");
          return;
        }

        if (assignmentForm.type === "lecturer") {
          await assignLecturerToCourse(assignmentForm.courseId, assignmentForm.userId);
          showAlert("success", "Lecturer assigned to course!");
        } else if (assignmentForm.type === "student") {
          await assignStudentToCourse(assignmentForm.courseId, assignmentForm.userId);
          showAlert("success", "Student assigned to course!");
        }
        break;

      case "moduleAssignment":
        if (!moduleAssignmentForm.userId || !moduleAssignmentForm.courseId || !moduleAssignmentForm.moduleIds?.length) {
          showAlert("danger", "Please select a user, course, and at least one module.");
          return;
        }

        for (const moduleId of moduleAssignmentForm.moduleIds) {
          if (moduleAssignmentForm.type === "lecturer") {
            await assignLecturerToModule(moduleId, moduleAssignmentForm.userId);
          } else if (moduleAssignmentForm.type === "student") {
            await assignStudentToModule(moduleId, moduleAssignmentForm.userId);
          }
        }

        showAlert("success", `${moduleAssignmentForm.type === "lecturer" ? "Lecturer" : "Student"} modules assigned successfully!`);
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
  


const handleLecturerDelete = async(lecturer) => {
  setConfirmData({
    type: "lecturer",
    item: lecturer,
    message: `Delete ${lecturer.firstName} ${lecturer.firstName}?`
  });
  setShowConfirm(true);
};

  const handleStudentDelete = async (student) => {
   setConfirmData({
    type: "student",
    item: student,
    message: `Delete ${student.firstName} ${student.lastName}?`
  });
  setShowConfirm(true);
  };
  const handleCourseDelete = (course) => {
  setConfirmData({
    type: "course",
    item: course,
    message: `Delete course "${course.courseName}"?`
  });
  setShowConfirm(true);
};

  const handleModuleDelete = (module) => {
  setConfirmData({
    type: "module",
    item: module,
    message: `Delete module "${module.moduleName}"?`
  });
  setShowConfirm(true);
};


  const handleConfirmDelete = async () => {
  const { type, item } = confirmData;
  try {
    if (type === "student") {
      await deleteStudent(item.id);
      fetchStudents().then(setStudents);
      showAlert("success", "Student deleted!");
    } else if (type === "lecturer") {
      await deleteLecturer(item.id);
      fetchLecturers().then(setLecturers);
      showAlert("success", "Lecturer deleted!");
    } else if (type === "course") {
      await deleteCourse(item.id);
      fetchCourses().then(setCourses);
      showAlert("success", "Course deleted!");
    } else if (type === "module") {
      await deleteModule(item.id);
      fetchModules().then(setModules);
      showAlert("success", "Module deleted!");
    }
  } catch (err) {
    console.error(err);
    showAlert("danger", "Failed to delete!");
  }
  setShowConfirm(false);
};

  // Search helpers
  const getFilteredLecturers = () => {
  if (!searchTerm) return lecturers;
  return lecturers.filter(
    (l) =>
      (l.firstName && l.firstName.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (l.lastName && l.lastName.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (l.lecturerNumber && l.lecturerNumber.toLowerCase().includes(searchTerm.toLowerCase()))
  );
};

const getFilteredStudents = () => {
  if (!searchTerm) return students;
  return students.filter(
    (s) =>
      (s.firstName && s.firstName.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (s.lastName && s.lastName.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (s.studentNumber && s.studentNumber.toLowerCase().includes(searchTerm.toLowerCase()))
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
              <SearchBox placeholder="Search lecturers by name or lecturer Number." value={searchTerm} onChange={setSearchTerm} />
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
              <SearchBox placeholder="Search students by name or Student Number." value={searchTerm} onChange={setSearchTerm} />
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
              <h4 className="mb-0">Assign users</h4>
              <div>
                <Button variant="primary" className="me-2" onClick={() => handleShowModal("assignment")}>
                  Assign Course
                </Button>
                <Button variant="secondary" onClick={() => handleShowModal("moduleAssignment")}>
                  Assign Modules
                </Button>
              </div>
            </Card.Header>
            <Card.Body>
              <p>
                Use "Assign Course" to assign a user to a course.<br />
                Use "Assign Modules" to assign a user to one or more modules of a course.
              </p>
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
  <Row className="g-0" style={{ height: "100vh" }}>
    <Col md={2} className="bg-light border-end " style={{ top: 0, height: "100vh" }}>
      <AdminSidebar activeTab={activeTab} setActiveTab={setActiveTab} onLogout={handleLogout} />
    </Col>
    <Col md={10} className="p-4">
      {renderContent()}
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
        moduleAssignmentForm={moduleAssignmentForm}
        setModuleAssignmentForm={setModuleAssignmentForm}
        courses={courses}
        lecturers={lecturers}
        students={students}
        modules={modules}
      />
      <ConfirmDialog
        show={showConfirm}
        title="Confirm Deletion"
        message={confirmData.message}
        onConfirm={handleConfirmDelete}
        onCancel={() => setShowConfirm(false)}
      />
    </Col>
    

  </Row>
);

};

export default AdminDashboard;
