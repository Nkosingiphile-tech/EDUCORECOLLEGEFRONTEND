import React, { useState, useEffect } from "react";
import { Button, Paper, Title, Group, Text, Box, Grid } from "@mantine/core";
import { AdminSidebar } from "../components/AdminSidebar";
import { AdminOverview } from "../components/AdminOverview";
import { DataTable, SearchBox, AlertMessage } from "../components/CommonComponents";
import { AdminModals } from "../components/AdminModals";
import ConfirmDialog from "../components/ConfirmDialog";
import {
  fetchLecturers, addLecturer, updateLecturer, deleteLecturer,
  fetchStudents, addStudent, updateStudent, deleteStudent,
  fetchCourses, addCourse, updateCourse, deleteCourse,
  fetchModules, addModule, updateModule, deleteModule,
  fetchDepartments, addDepartment, updateDepartment, deleteDepartment,
  assignLecturerToCourse, assignStudentToCourse,
  assignLecturerToModule, assignStudentToModule
} from "../utils/dataUtils";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("overview");
  
  // ==========================================
  // DATA STATES
  // ==========================================
  const [departments, setDepartments] = useState([]);
  const [lecturers, setLecturers] = useState([]);
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [modules, setModules] = useState([]);
  
  // ==========================================
  // UI STATES
  // ==========================================
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState("");
  const [editingItem, setEditingItem] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [alert, setAlert] = useState({ show: false, variant: "", message: "" });
  const [showConfirm, setShowConfirm] = useState(false);
  const [confirmData, setConfirmData] = useState({});

  // ==========================================
  // FORM STATES
  // ==========================================
  const [departmentForm, setDepartmentForm] = useState({ name: "", code: "", description: "", hodId: "" });
  const [lecturerForm, setLecturerForm] = useState({ firstName: "", lastName: "", email: "", phoneNumber: "", departmentId: "" });
  const [studentForm, setStudentForm] = useState({ firstName: "", lastName: "", email: "", gender: "", dateOfBirth: "", homeAddress: "", phoneNumber: "" });
  const [courseForm, setCourseForm] = useState({ courseName: "", courseCode: "", description: "", departmentId: "" });
  const [moduleForm, setModuleForm] = useState({ moduleName: "", moduleCode: "", description: "", courseId: "" });
  const [assignmentForm, setAssignmentForm] = useState({ type: "lecturer", userId: "", courseId: "", moduleId: "" });
  const [moduleAssignmentForm, setModuleAssignmentForm] = useState({ type: "lecturer", userId: "", courseId: "", moduleIds: [] });

  // ==========================================
  // BULK UPLOAD STATES
  // ==========================================
  const [bulkType, setBulkType] = useState("student"); // "student" or "lecturer"
  const [bulkFile, setBulkFile] = useState(null);
  const [bulkData, setBulkData] = useState([]);
  const [isUploading, setIsUploading] = useState(false);

  // ==========================================
  // EFFECTS (Initial Load)
  // ==========================================
  useEffect(() => {
    fetchDepartments().then(setDepartments).catch(() => console.log("Departments API pending"));
    fetchLecturers().then(setLecturers);
    fetchStudents().then(setStudents);
    fetchCourses().then(setCourses);
    fetchModules().then(setModules);
  }, []);

  const showAlert = (variant, message) => {
    setAlert({ show: true, variant, message });
    setTimeout(() => setAlert({ show: false, variant: "", message: "" }), 4000);
  };

  // ==========================================
  // MODAL & SUBMIT HANDLERS
  // ==========================================
  const handleShowModal = (type, item = null) => {
    setModalType(type);
    setEditingItem(item);
    setShowModal(true);

    switch (type) {
      case "department": setDepartmentForm(item || { name: "", code: "", description: "", hodId: "" }); break;
      case "lecturer": setLecturerForm(item ? { ...item } : { firstName: "", lastName: "", email: "", phoneNumber: "", departmentId: "" }); break;
      case "student": setStudentForm(item ? { ...item } : { firstName: "", lastName: "", email: "", gender: "", dateOfBirth: "", homeAddress: "", phoneNumber: "" }); break;
      case "course": setCourseForm(item || { courseName: "", courseCode: "", description: "", departmentId: "" }); break;
      case "module": setModuleForm(item || { moduleName: "", moduleCode: "", description: "", courseId: "" }); break;
      case "assignment": setAssignmentForm({ type: "lecturer", userId: "", courseId: "", moduleId: "" }); break;
      case "moduleAssignment": setModuleAssignmentForm({ type: "lecturer", userId: "", courseId: "", moduleIds: [] }); break;
      case "bulkUpload": setBulkFile(null); setBulkData([]); break;
      default: break;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      switch (modalType) {
        case "department":
          if (editingItem) { await updateDepartment(editingItem.id, departmentForm); showAlert("success", "Department updated!"); } 
          else { await addDepartment(departmentForm); showAlert("success", "Department added!"); }
          fetchDepartments().then(setDepartments); break;
        case "lecturer":
          if (editingItem) { await updateLecturer(editingItem.id, lecturerForm); showAlert("success", "Lecturer updated!"); } 
          else { await addLecturer(lecturerForm); showAlert("success", "Lecturer added!"); }
          fetchLecturers().then(setLecturers); break;
        case "student":
          if (editingItem) { await updateStudent(editingItem.id, studentForm); showAlert("success", "Student updated!"); } 
          else { await addStudent(studentForm); showAlert("success", "Student added!"); }
          fetchStudents().then(setStudents); break;
        case "course":
          if (editingItem) { await updateCourse(editingItem.id, courseForm); showAlert("success", "Course updated!"); } 
          else { await addCourse(courseForm); showAlert("success", "Course added!"); }
          fetchCourses().then(setCourses); break;
        case "module":
          if (editingItem) { await updateModule(editingItem.id, moduleForm); showAlert("success", "Module updated!"); } 
          else { await addModule(moduleForm); showAlert("success", "Module added!"); }
          fetchModules().then(setModules); break;
        case "assignment":
          if (!assignmentForm.userId || !assignmentForm.courseId) return showAlert("danger", "Please select a user and course.");
          if (assignmentForm.type === "lecturer") { await assignLecturerToCourse(assignmentForm.courseId, assignmentForm.userId); showAlert("success", "Lecturer assigned!"); } 
          else { await assignStudentToCourse(assignmentForm.courseId, assignmentForm.userId); showAlert("success", "Student assigned!"); }
          break;
        case "moduleAssignment":
          if (!moduleAssignmentForm.userId || !moduleAssignmentForm.courseId || !moduleAssignmentForm.moduleIds?.length) {
            return showAlert("danger", "Please select a user, course, and modules.");
          }
          for (const moduleId of moduleAssignmentForm.moduleIds) {
            if (moduleAssignmentForm.type === "lecturer") await assignLecturerToModule(moduleId, moduleAssignmentForm.userId);
            else await assignStudentToModule(moduleId, moduleAssignmentForm.userId);
          }
          showAlert("success", `${moduleAssignmentForm.type === "lecturer" ? "Lecturer" : "Student"} modules assigned!`); break;
        default: break;
      }
    } catch (err) {
      console.error(err);
      showAlert("danger", "Operation failed! Check console.");
    }
    setShowModal(false);
  };

  // ==========================================
  // BULK UPLOAD HANDLERS
  // ==========================================
  const handleFileUpload = (file) => {
    setBulkFile(file);
    if (!file) return setBulkData([]);

    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target.result;
      const rows = text.split('\n').filter(row => row.trim().length > 0); 
      if (rows.length < 2) return; 

      const headers = rows[0].split(',').map(h => h.trim());
      const parsedData = rows.slice(1).map(row => {
        const values = row.split(',');
        let obj = {};
        headers.forEach((header, index) => {
          // Remove carriage returns (\r) and trim whitespace
          obj[header] = values[index] ? values[index].replace('\r', '').trim() : "";
        });
        return obj;
      });

      setBulkData(parsedData);
    };
    reader.readAsText(file);
  };

  const handleBulkSubmit = async (e) => {
    e.preventDefault();
    if (bulkData.length === 0) return;

    setIsUploading(true);
    let successCount = 0;

    try {
      for (const row of bulkData) {
        if (bulkType === "student") await addStudent(row);
        else if (bulkType === "lecturer") await addLecturer(row);
        successCount++;
      }
      showAlert("success", `Successfully uploaded ${successCount} ${bulkType}s!`);
      if (bulkType === "student") fetchStudents().then(setStudents);
      if (bulkType === "lecturer") fetchLecturers().then(setLecturers);
      setShowModal(false);
      setBulkFile(null);
      setBulkData([]);
    } catch (err) {
      console.error(err);
      showAlert("danger", `Upload failed after ${successCount} rows. Check formatting or console.`);
    }
    setIsUploading(false);
  };

  // ==========================================
  // DELETE HANDLERS
  // ==========================================
  const triggerDelete = (type, item, message) => {
    setConfirmData({ type, item, message });
    setShowConfirm(true);
  };

  const handleConfirmDelete = async () => {
    const { type, item } = confirmData;
    try {
      if (type === "department") { await deleteDepartment(item.id); fetchDepartments().then(setDepartments); }
      if (type === "student") { await deleteStudent(item.id); fetchStudents().then(setStudents); }
      if (type === "lecturer") { await deleteLecturer(item.id); fetchLecturers().then(setLecturers); }
      if (type === "course") { await deleteCourse(item.id); fetchCourses().then(setCourses); }
      if (type === "module") { await deleteModule(item.id); fetchModules().then(setModules); }
      showAlert("success", `${type.charAt(0).toUpperCase() + type.slice(1)} deleted!`);
    } catch (err) {
      console.error(err);
      showAlert("danger", "Failed to delete!");
    }
    setShowConfirm(false);
  };

  // ==========================================
  // HELPERS & COLUMNS
  // ==========================================
  const getFilteredData = (dataArray) => {
    if (!searchTerm) return dataArray;
    return dataArray.filter(item => 
      Object.values(item).some(val => 
        String(val).toLowerCase().includes(searchTerm.toLowerCase())
      )
    );
  };

  const departmentColumns = [
    { key: "code", header: "Code" },
    { key: "name", header: "Department Name" },
    { key: "description", header: "Description" },
    {
      key: "hodId", header: "Head of Dept (HOD)",
      render: (hodId) => {
        const hod = lecturers.find((l) => String(l.id) === String(hodId));
        return hod ? `${hod.firstName} ${hod.lastName}` : "Not Assigned";
      }
    }
  ];

  const lecturerColumns = [
    { key: "firstName", header: "First Name" },
    { key: "lastName", header: "Last Name" },
    { key: "email", header: "Email" },
    { key: "lecturerNumber", header: "Lecturer Number" },
    {
      key: "departmentId", header: "Department",
      render: (deptId) => {
        const dept = departments.find((d) => String(d.id) === String(deptId));
        return dept ? dept.code : "Unassigned";
      }
    }
  ];

  const studentColumns = [
    { key: "firstName", header: "First Name" },
    { key: "lastName", header: "Last Name" },
    { key: "email", header: "Email" },
    { key: "studentNumber", header: "Student Number" }
  ];

  const courseColumns = [
    { key: "courseCode", header: "Code" },
    { key: "courseName", header: "Name" },
    {
      key: "departmentId", header: "Department",
      render: (deptId) => {
        const dept = departments.find((d) => String(d.id) === String(deptId));
        return dept ? dept.code : "Unassigned";
      }
    }
  ];

  const moduleColumns = [
    { key: "moduleCode", header: "Code" },
    { key: "moduleName", header: "Name" },
    {
      key: "courseId", header: "Course",
      render: (courseId) => {
        const course = courses.find((c) => String(c.id) === String(courseId));
        return course ? course.courseCode : "Unknown";
      }
    }
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  // ==========================================
  // RENDER UI TABS
  // ==========================================
  const renderContent = () => {
    if (activeTab === "overview") {
      return <AdminOverview lecturers={lecturers} students={students} courses={courses} modules={modules} onAssignUsers={() => setActiveTab("assign")} onListUsers={() => setActiveTab("list")} />;
    }

    return (
      <Box>
        {alert.show && (
          <AlertMessage variant={alert.variant} message={alert.message} onClose={() => setAlert({ show: false, variant: "", message: "" })} />
        )}

        {activeTab === "departments" && (
          <Paper withBorder radius="md" p="md">
            <Group justify="space-between" mb="md">
              <Title order={3}>Manage Departments</Title>
              <Button onClick={() => handleShowModal("department")}>Add Department</Button>
            </Group>
            <DataTable
              columns={departmentColumns}
              data={departments}
              onEdit={(dept) => handleShowModal("department", dept)}
              onDelete={(dept) => triggerDelete("department", dept, `Delete department "${dept.name}"?`)}
              emptyMessage="No departments found."
            />
          </Paper>
        )}

        {activeTab === "lecturers" && (
          <Paper withBorder radius="md" p="md">
            <Group justify="space-between" mb="md">
              <Title order={3}>Manage Lecturers</Title>
              <Group>
                <Button variant="light" onClick={() => { setBulkType("lecturer"); handleShowModal("bulkUpload"); }}>Bulk Import</Button>
                <Button onClick={() => handleShowModal("lecturer")}>Add Lecturer</Button>
              </Group>
            </Group>
            <Box mb="md"><SearchBox placeholder="Search lecturers..." value={searchTerm} onChange={setSearchTerm} /></Box>
            <DataTable
              columns={lecturerColumns}
              data={getFilteredData(lecturers)}
              onEdit={(lecturer) => handleShowModal("lecturer", lecturer)}
              onDelete={(lecturer) => triggerDelete("lecturer", lecturer, `Delete ${lecturer.firstName} ${lecturer.lastName}?`)}
              emptyMessage="No lecturers found"
            />
          </Paper>
        )}

        {activeTab === "students" && (
          <Paper withBorder radius="md" p="md">
            <Group justify="space-between" mb="md">
              <Title order={3}>Manage Students</Title>
              <Group>
                <Button variant="light" onClick={() => { setBulkType("student"); handleShowModal("bulkUpload"); }}>Bulk Import</Button>
                <Button onClick={() => handleShowModal("student")}>Add Student</Button>
              </Group>
            </Group>
            <Box mb="md"><SearchBox placeholder="Search students..." value={searchTerm} onChange={setSearchTerm} /></Box>
            <DataTable
              columns={studentColumns}
              data={getFilteredData(students)}
              onEdit={(student) => handleShowModal("student", student)}
              onDelete={(student) => triggerDelete("student", student, `Delete ${student.firstName} ${student.lastName}?`)}
              emptyMessage="No students found"
            />
          </Paper>
        )}

        {activeTab === "courses" && (
          <Paper withBorder radius="md" p="md">
            <Group justify="space-between" mb="md">
              <Title order={3}>Manage Courses</Title>
              <Button onClick={() => handleShowModal("course")}>Add Course</Button>
            </Group>
            <DataTable
              columns={courseColumns}
              data={courses}
              onEdit={(course) => handleShowModal("course", course)}
              onDelete={(course) => triggerDelete("course", course, `Delete course "${course.courseName}"?`)}
              emptyMessage="No courses found"
            />
          </Paper>
        )}

        {activeTab === "modules" && (
          <Paper withBorder radius="md" p="md">
            <Group justify="space-between" mb="md">
              <Title order={3}>Manage Modules</Title>
              <Button onClick={() => handleShowModal("module")}>Add Module</Button>
            </Group>
            <DataTable
              columns={moduleColumns}
              data={modules}
              onEdit={(module) => handleShowModal("module", module)}
              onDelete={(module) => triggerDelete("module", module, `Delete module "${module.moduleName}"?`)}
              emptyMessage="No modules found"
            />
          </Paper>
        )}

        {activeTab === "assign" && (
          <Paper withBorder radius="md" p="md">
            <Group justify="space-between" mb="md">
              <Title order={3}>Assign Users</Title>
              <Group>
                <Button variant="filled" onClick={() => handleShowModal("assignment")}>Assign Course</Button>
                <Button variant="light" onClick={() => handleShowModal("moduleAssignment")}>Assign Modules</Button>
              </Group>
            </Group>
          </Paper>
        )}
      </Box>
    );
  };

  return (
    <Grid gutter={0} style={{ minHeight: "100vh", margin: 0 }}>
      <Grid.Col span={{ base: 12, md: 2 }} style={{ borderRight: "1px solid var(--mantine-color-gray-3)", backgroundColor: "var(--mantine-color-gray-0)" }}>
        <AdminSidebar activeTab={activeTab} setActiveTab={setActiveTab} onLogout={handleLogout} />
      </Grid.Col>
      <Grid.Col span={{ base: 12, md: 10 }} p="xl">
        {renderContent()}
        
        <AdminModals
          showModal={showModal}
          modalType={modalType}
          editingItem={editingItem}
          setShowModal={setShowModal}
          handleSubmit={handleSubmit}
          departmentForm={departmentForm} setDepartmentForm={setDepartmentForm}
          lecturerForm={lecturerForm} setLecturerForm={setLecturerForm}
          studentForm={studentForm} setStudentForm={setStudentForm}
          courseForm={courseForm} setCourseForm={setCourseForm}
          moduleForm={moduleForm} setModuleForm={setModuleForm}
          assignmentForm={assignmentForm} setAssignmentForm={setAssignmentForm}
          moduleAssignmentForm={moduleAssignmentForm} setModuleAssignmentForm={setModuleAssignmentForm}
          departments={departments} courses={courses} lecturers={lecturers} students={students} modules={modules}
          
          // Bulk Upload Props
          bulkType={bulkType}
          bulkFile={bulkFile}
          setBulkFile={setBulkFile}
          bulkData={bulkData}
          handleFileUpload={handleFileUpload}
          handleBulkSubmit={handleBulkSubmit}
          isUploading={isUploading}
        />
        
        <ConfirmDialog
          show={showConfirm}
          title="Confirm Deletion"
          message={confirmData.message}
          onConfirm={handleConfirmDelete}
          onCancel={() => setShowConfirm(false)}
        />
      </Grid.Col>
    </Grid>
  );
};

export default AdminDashboard;