import React from "react";
// 1. Add FileInput, Table, Badge, ScrollArea, Group, and Text here
import { TextInput, Textarea, Select, MultiSelect, SimpleGrid, Box, FileInput, Table, Badge, ScrollArea, Group, Text } from "@mantine/core";

import { IconUpload } from "@tabler/icons-react";
import { FormModal } from "./CommonComponents";

export const AdminModals = ({
  showModal,
  modalType,
  editingItem,
  setShowModal,
  handleSubmit,
  lecturerForm,
  setLecturerForm,
  studentForm,
  setStudentForm,
  courseForm,
  setCourseForm,
  moduleForm,
  setModuleForm,
  departmentForm,           // NEW PROP
  setDepartmentForm,        // NEW PROP
  assignmentForm,
  setAssignmentForm,
  moduleAssignmentForm,
  setModuleAssignmentForm,
  departments = [],         // NEW PROP
  courses = [],
  lecturers = [],
  students = [],
  modules = [],

  bulkType,
  bulkFile,
  setBulkFile,
  bulkData,
  handleFileUpload,
  handleBulkSubmit,
  isUploading
}) => {
  // Helpers for dropdowns
  const getDepartmentOptions = () => departments.map(d => ({ value: String(d.id), label: d.name }));
  const getCourseOptions = () => courses.map(c => ({ value: String(c.id), label: `${c.courseName} (${c.courseCode})` }));
  const getLecturerOptions = () => lecturers.map(l => ({ value: String(l.id), label: `${l.firstName} ${l.lastName}` }));
  const getUserOptions = (type) => {
    const users = type === "lecturer" ? lecturers : students;
    return users.map(u => ({ value: String(u.id), label: `${u.firstName} ${u.lastName}` }));
  };
  const getFilteredModuleOptions = (courseId) => {
    return modules
      .filter((m) => String(m.courseId) === String(courseId))
      .map(m => ({ value: String(m.id), label: m.moduleName }));
  };

  return (
    <>
      {/* ---------------- DEPARTMENT MODAL (NEW) ---------------- */}
      <FormModal
        show={showModal && modalType === "department"}
        onHide={() => setShowModal(false)}
        title={editingItem ? "Edit Department" : "Add Department"}
        onSubmit={handleSubmit}
      >
        <Box mb="md">
          <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md" mb="md">
            <TextInput
              label="Department Code"
              placeholder="e.g., SOCS"
              value={departmentForm?.code || ""}
              onChange={(e) => setDepartmentForm({ ...departmentForm, code: e.currentTarget.value })}
              required
            />
            <TextInput
              label="Department Name"
              placeholder="e.g., School of Computer Science"
              value={departmentForm?.name || ""}
              onChange={(e) => setDepartmentForm({ ...departmentForm, name: e.currentTarget.value })}
              required
            />
            <Select
              label="Head of Department (HOD)"
              placeholder="Select Lecturer"
              data={getLecturerOptions()}
              value={departmentForm?.hodId ? String(departmentForm.hodId) : null}
              onChange={(val) => setDepartmentForm({ ...departmentForm, hodId: val || "" })}
              clearable
            />
          </SimpleGrid>
          <Textarea
            label="Description"
            minRows={3}
            value={departmentForm?.description || ""}
            onChange={(e) => setDepartmentForm({ ...departmentForm, description: e.currentTarget.value })}
          />
        </Box>
      </FormModal>

      {/* ---------------- LECTURER MODAL (UPDATED) ---------------- */}
      <FormModal
        show={showModal && modalType === "lecturer"}
        onHide={() => setShowModal(false)}
        title={editingItem ? "Edit Lecturer" : "Add Lecturer"}
        onSubmit={handleSubmit}
      >
        <Box mb="md">
          <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md" mb="md">
            <TextInput
              label="First Name"
              value={lecturerForm.firstName}
              onChange={(e) => setLecturerForm({ ...lecturerForm, firstName: e.currentTarget.value })}
              required
            />
            <TextInput
              label="Last Name"
              value={lecturerForm.lastName}
              onChange={(e) => setLecturerForm({ ...lecturerForm, lastName: e.currentTarget.value })}
              required
            />
            <TextInput
              label="Email"
              type="email"
              value={lecturerForm.email}
              onChange={(e) => setLecturerForm({ ...lecturerForm, email: e.currentTarget.value })}
              required
            />
            <TextInput
              label="Phone Number"
              type="tel"
              value={lecturerForm.phoneNumber}
              onChange={(e) => setLecturerForm({ ...lecturerForm, phoneNumber: e.currentTarget.value })}
            />
            {/* NEW: Assign Lecturer to Department */}
            <Select
              label="Department"
              placeholder="Assign to Department"
              data={getDepartmentOptions()}
              value={lecturerForm.departmentId ? String(lecturerForm.departmentId) : null}
              onChange={(val) => setLecturerForm({ ...lecturerForm, departmentId: val || "" })}
            />
          </SimpleGrid>
        </Box>
      </FormModal>

      {/* ---------------- COURSE MODAL (UPDATED) ---------------- */}
      <FormModal
        show={showModal && modalType === "course"}
        onHide={() => setShowModal(false)}
        title={editingItem ? "Edit Course" : "Add Course"}
        onSubmit={handleSubmit}
      >
        <Box mb="md">
          <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md" mb="md">
            <TextInput
              label="Course Code"
              value={courseForm.courseCode}
              onChange={(e) => setCourseForm({ ...courseForm, courseCode: e.currentTarget.value })}
              required
            />
            <TextInput
              label="Course Name"
              value={courseForm.courseName}
              onChange={(e) => setCourseForm({ ...courseForm, courseName: e.currentTarget.value })}
              required
            />
             {/* NEW: Assign Course to Department */}
            <Select
              label="Department"
              placeholder="Assign to Department"
              data={getDepartmentOptions()}
              value={courseForm.departmentId ? String(courseForm.departmentId) : null}
              onChange={(val) => setCourseForm({ ...courseForm, departmentId: val || "" })}
              required
            />
          </SimpleGrid>
          <Textarea
            label="Description"
            minRows={3}
            value={courseForm.description}
            onChange={(e) => setCourseForm({ ...courseForm, description: e.currentTarget.value })}
          />
        </Box>
      </FormModal>

      {/* ... KEEP YOUR EXISTING STUDENT, MODULE, AND ASSIGNMENT MODALS EXACTLY AS THEY WERE HERE ... */}
      {/* ---------------- BULK UPLOAD MODAL (NEW) ---------------- */}
      <FormModal
        show={showModal && modalType === "bulkUpload"}
        onHide={() => {
          setShowModal(false);
          setBulkFile(null); // clear file on close
        }}
        title={`Bulk Upload ${bulkType === 'lecturer' ? 'Lecturers' : 'Students'}`}
        onSubmit={handleBulkSubmit}
        submitText={isUploading ? "Uploading..." : `Upload ${bulkData.length} Records`}
      >
        <Box mb="md">
          <Text size="sm" c="dimmed" mb="md">
            Please upload a standard <b>.csv</b> file. The first row must contain exact header names like <i>firstName, lastName, email</i>.
          </Text>

          <FileInput
            label="Upload CSV File"
            placeholder="Click to browse or drag file here"
            accept=".csv"
            leftSection={<IconUpload size={20} />}
            value={bulkFile}
            onChange={handleFileUpload}
            clearable
            required
            mb="xl"
          />

          {/* Data Preview Table */}
          {bulkData.length > 0 && (
            <>
              <Group justify="space-between" mb="xs">
                <Text fw={600} size="sm">Data Preview</Text>
                <Badge color="blue">{bulkData.length} valid rows detected</Badge>
              </Group>
              <ScrollArea h={250} type="always" offsetScrollbars>
                <Table striped highlightOnHover withTableBorder withColumnBorders>
                  <Table.Thead>
                    <Table.Tr>
                      {Object.keys(bulkData[0]).map((header, i) => (
                        <Table.Th key={i}>{header}</Table.Th>
                      ))}
                    </Table.Tr>
                  </Table.Thead>
                  <Table.Tbody>
                    {bulkData.slice(0, 5).map((row, rowIndex) => (
                      <Table.Tr key={rowIndex}>
                        {Object.values(row).map((val, colIndex) => (
                          <Table.Td key={colIndex}>{val}</Table.Td>
                        ))}
                      </Table.Tr>
                    ))}
                  </Table.Tbody>
                </Table>
              </ScrollArea>
              {bulkData.length > 5 && (
                <Text size="xs" c="dimmed" mt="xs" ta="center">
                  Showing first 5 rows... ({bulkData.length - 5} more rows hidden)
                </Text>
              )}
            </>
          )}
        </Box>
      </FormModal>
    </>
  );
};