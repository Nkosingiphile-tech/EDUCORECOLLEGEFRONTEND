import React from "react";
import { Form, Row, Col } from "react-bootstrap";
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
  assignmentForm,
  setAssignmentForm,
  courses = [],
  lecturers = [],
  students = [],
  modules = []
}) => {
  return (
    <>
      {/* Lecturer Modal */}
      <FormModal
        show={showModal && modalType === "lecturer"}
        onHide={() => setShowModal(false)}
        title={editingItem ? "Edit Lecturer" : "Add Lecturer"}
        onSubmit={handleSubmit}
      >
        <Row>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>First Name</Form.Label>
              <Form.Control
                type="text"
                value={lecturerForm.firstName}
                onChange={(e) => setLecturerForm({ ...lecturerForm, firstName: e.target.value })}
                required
              />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Last Name</Form.Label>
              <Form.Control
                type="text"
                value={lecturerForm.lastName}
                onChange={(e) => setLecturerForm({ ...lecturerForm, lastName: e.target.value })}
                required
              />
            </Form.Group>
          </Col>
        </Row>
        <Row>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                value={lecturerForm.email}
                onChange={(e) => setLecturerForm({ ...lecturerForm, email: e.target.value })}
                required
              />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Phone Number</Form.Label>
              <Form.Control
                type="tel"
                value={lecturerForm.phoneNumber}
                onChange={(e) => setLecturerForm({ ...lecturerForm, phoneNumber: e.target.value })}
              />
            </Form.Group>
          </Col>
        </Row>
      </FormModal>

      {/* Student Modal */}
      <FormModal
        show={showModal && modalType === "student"}
        onHide={() => setShowModal(false)}
        title={editingItem ? "Edit Student" : "Add Student"}
        onSubmit={handleSubmit}
      >
        <Row>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>First Name</Form.Label>
              <Form.Control
                type="text"
                value={studentForm.firstName}
                onChange={(e) => setStudentForm({ ...studentForm, firstName: e.target.value })}
                required
              />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Last Name</Form.Label>
              <Form.Control
                type="text"
                value={studentForm.lastName}
                onChange={(e) => setStudentForm({ ...studentForm, lastName: e.target.value })}
                required
              />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Gender</Form.Label>
              <Form.Select
                value={studentForm.gender}
                onChange={(e) => setStudentForm({ ...studentForm, gender: e.target.value })}
                required
              >
                <option value="">--Select Gender--</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </Form.Select>
            </Form.Group>
          </Col>
        </Row>
        <Row>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                value={studentForm.email}
                onChange={(e) => setStudentForm({ ...studentForm, email: e.target.value })}
                required
              />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Home Address</Form.Label>
              <Form.Control
                type="text"
                value={studentForm.homeAddress}
                onChange={(e) => setStudentForm({ ...studentForm, homeAddress: e.target.value })}
              />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Phone Number</Form.Label>
              <Form.Control
                type="tel"
                value={studentForm.phoneNumber}
                onChange={(e) => setStudentForm({ ...studentForm, phoneNumber: e.target.value })}
              />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Date of Birth</Form.Label>
              <input
                type="date"
                className="form-control"
                value={studentForm.dateOfBirth}
                onChange={(e) => setStudentForm({ ...studentForm, dateOfBirth: e.target.value })}
                required
              />
            </Form.Group>
          </Col>
        </Row>
      </FormModal>

      {/* Course Modal */}
      <FormModal
        show={showModal && modalType === "course"}
        onHide={() => setShowModal(false)}
        title={editingItem ? "Edit Course" : "Add Course"}
        onSubmit={handleSubmit}
      >
        <Row>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Course Code</Form.Label>
              <Form.Control
                type="text"
                value={courseForm.courseCode}
                onChange={(e) => setCourseForm({ ...courseForm, courseCode: e.target.value })}
                required
              />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Course Name</Form.Label>
              <Form.Control
                type="text"
                value={courseForm.courseName}
                onChange={(e) => setCourseForm({ ...courseForm, courseName: e.target.value })}
                required
              />
            </Form.Group>
          </Col>
        </Row>
        <Row>
          <Col md={12}>
            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value={courseForm.description}
                onChange={(e) => setCourseForm({ ...courseForm, description: e.target.value })}
              />
            </Form.Group>
          </Col>
        </Row>
      </FormModal>

      {/* Module Modal */}
      <FormModal
        show={showModal && modalType === "module"}
        onHide={() => setShowModal(false)}
        title={editingItem ? "Edit Module" : "Add Module"}
        onSubmit={handleSubmit}
      >
        <Row>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Module Code</Form.Label>
              <Form.Control
                type="text"
                value={moduleForm.moduleCode}
                onChange={(e) => setModuleForm({ ...moduleForm, moduleCode: e.target.value })}
                required
              />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Module Name</Form.Label>
              <Form.Control
                type="text"
                value={moduleForm.moduleName}
                onChange={(e) => setModuleForm({ ...moduleForm, moduleName: e.target.value })}
                required
              />
            </Form.Group>
          </Col>
        </Row>
        <Row>
          <Col md={12}>
            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value={moduleForm.description}
                onChange={(e) => setModuleForm({ ...moduleForm, description: e.target.value })}
              />
            </Form.Group>
          </Col>
        </Row>
        <Row>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Course</Form.Label>
              <Form.Select
                value={moduleForm.courseId}
                onChange={(e) => setModuleForm({ ...moduleForm, courseId: e.target.value })}
                required
              >
                <option value="">Select Course</option>
                {courses?.map((course) => (
                  <option key={course.id} value={course.id}>
                    {course.courseName} ({course.courseCode})
                  </option>
                ))}
              </Form.Select>
            </Form.Group>
          </Col>
        </Row>
      </FormModal>

      {/* Assignment Modal */}
      <FormModal
        show={showModal && modalType === "assignment"}
        onHide={() => setShowModal(false)}
        title="Assign User to Course"
        onSubmit={handleSubmit}
      >
        <Row>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Assign Type</Form.Label>
              <Form.Select
                value={assignmentForm.type}
                onChange={(e) => setAssignmentForm({ ...assignmentForm, type: e.target.value })}
                required
              >
                <option value="lecturer">Lecturer</option>
                <option value="student">Student</option>
              </Form.Select>
            </Form.Group>
          </Col>
        </Row>

        <Row>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>User</Form.Label>
              {assignmentForm.type === "lecturer" ? (
                <Form.Select
                  value={assignmentForm.userId}
                  onChange={(e) => setAssignmentForm({ ...assignmentForm, userId: e.target.value })}
                  required
                >
                  <option value="">--Select Lecturer--</option>
                  {lecturers?.map((lecturer) => (
                    <option key={lecturer.id} value={lecturer.id}>
                      {lecturer.firstName} {lecturer.lastName}
                    </option>
                  ))}
                </Form.Select>
              ) : (
                <Form.Select
                  value={assignmentForm.userId}
                  onChange={(e) => setAssignmentForm({ ...assignmentForm, userId: e.target.value })}
                  required
                >
                  <option value="">--Select Student--</option>
                  {students?.map((student) => (
                    <option key={student.id} value={student.id}>
                      {student.firstName} {student.lastName}
                    </option>
                  ))}
                </Form.Select>
              )}
            </Form.Group>
          </Col>
        </Row>

        <Row>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Course</Form.Label>
              <Form.Select
                value={assignmentForm.courseId}
                onChange={(e) => setAssignmentForm({ ...assignmentForm, courseId: e.target.value })}
                required
              >
                <option value="">--Select Course--</option>
                {courses?.map((course) => (
                  <option key={course.id} value={course.id}>
                    {course.courseName}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>
          </Col>

          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Module (Optional)</Form.Label>
              <Form.Select
                value={assignmentForm.moduleId || ""}
                onChange={(e) => setAssignmentForm({ ...assignmentForm, moduleId: e.target.value })}
              >
                <option value="">--Select Module--</option>
                {modules?.map((module) => (
                  <option key={module.id} value={module.id}>
                    {module.moduleName}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>
          </Col>
        </Row>
      </FormModal>
    </>
  );
};
