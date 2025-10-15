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
  moduleAssignmentForm,
  setModuleAssignmentForm,
  courses = [],
  lecturers = [],
  students = [],
  modules = []
}) => {
  return (
    <>
      {/* ---------------- LECTURER MODAL ---------------- */}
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
                onChange={(e) =>
                  setLecturerForm({ ...lecturerForm, firstName: e.target.value })
                }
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
                onChange={(e) =>
                  setLecturerForm({ ...lecturerForm, lastName: e.target.value })
                }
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
                onChange={(e) =>
                  setLecturerForm({ ...lecturerForm, email: e.target.value })
                }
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
                onChange={(e) =>
                  setLecturerForm({ ...lecturerForm, phoneNumber: e.target.value })
                }
              />
            </Form.Group>
          </Col>
        </Row>
      </FormModal>

      {/* ---------------- STUDENT MODAL ---------------- */}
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
                onChange={(e) =>
                  setStudentForm({ ...studentForm, firstName: e.target.value })
                }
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
                onChange={(e) =>
                  setStudentForm({ ...studentForm, lastName: e.target.value })
                }
                required
              />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Gender</Form.Label>
              <Form.Select
                value={studentForm.gender}
                onChange={(e) =>
                  setStudentForm({ ...studentForm, gender: e.target.value })
                }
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
                onChange={(e) =>
                  setStudentForm({ ...studentForm, email: e.target.value })
                }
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
                onChange={(e) =>
                  setStudentForm({ ...studentForm, homeAddress: e.target.value })
                }
              />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Phone Number</Form.Label>
              <Form.Control
                type="tel"
                value={studentForm.phoneNumber}
                onChange={(e) =>
                  setStudentForm({ ...studentForm, phoneNumber: e.target.value })
                }
              />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Date of Birth</Form.Label>
              <Form.Control
                type="date"
                value={studentForm.dateOfBirth}
                onChange={(e) =>
                  setStudentForm({ ...studentForm, dateOfBirth: e.target.value })
                }
                required
              />
            </Form.Group>
          </Col>
        </Row>
      </FormModal>

      {/* ---------------- COURSE MODAL ---------------- */}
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
                onChange={(e) =>
                  setCourseForm({ ...courseForm, courseCode: e.target.value })
                }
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
                onChange={(e) =>
                  setCourseForm({ ...courseForm, courseName: e.target.value })
                }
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
                onChange={(e) =>
                  setCourseForm({ ...courseForm, description: e.target.value })
                }
              />
            </Form.Group>
          </Col>
        </Row>
      </FormModal>

      {/* ---------------- MODULE MODAL ---------------- */}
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
                onChange={(e) =>
                  setModuleForm({ ...moduleForm, moduleCode: e.target.value })
                }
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
                onChange={(e) =>
                  setModuleForm({ ...moduleForm, moduleName: e.target.value })
                }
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
                onChange={(e) =>
                  setModuleForm({ ...moduleForm, description: e.target.value })
                }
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
                onChange={(e) =>
                  setModuleForm({ ...moduleForm, courseId: e.target.value })
                }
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

      {/* ---------------- ASSIGNMENT MODAL (Course) ---------------- */}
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
                onChange={(e) =>
                  setAssignmentForm({ ...assignmentForm, type: e.target.value })
                }
                required
              >
                <option value="">--Select Type--</option>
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
              <Form.Select
                value={assignmentForm.userId}
                onChange={(e) =>
                  setAssignmentForm({ ...assignmentForm, userId: e.target.value })
                }
                required
              >
                <option value="">
                  --Select {assignmentForm.type === "lecturer" ? "Lecturer" : "Student"}--
                </option>
                {(assignmentForm.type === "lecturer" ? lecturers : students)?.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.firstName} {u.lastName}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>
          </Col>
        </Row>

        <Row>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Course</Form.Label>
              <Form.Select
                value={assignmentForm.courseId}
                onChange={(e) =>
                  setAssignmentForm({ ...assignmentForm, courseId: e.target.value })
                }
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
        </Row>
      </FormModal>

      {/* ---------------- MODULE ASSIGNMENT MODAL ---------------- */}
      <FormModal
        show={showModal && modalType === "moduleAssignment"}
        onHide={() => setShowModal(false)}
        title="Assign Modules to User"
        onSubmit={handleSubmit}
      >
        <Row>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Assign Type</Form.Label>
              <Form.Select
                value={moduleAssignmentForm.type}
                onChange={(e) =>
                  setModuleAssignmentForm({ ...moduleAssignmentForm, type: e.target.value })
                }
                required
              >
                <option value="">--Select Type--</option>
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
              <Form.Select
                value={moduleAssignmentForm.userId}
                onChange={(e) =>
                  setModuleAssignmentForm({ ...moduleAssignmentForm, userId: e.target.value })
                }
                required
              >
                <option value="">
                  --Select {moduleAssignmentForm.type === "lecturer" ? "Lecturer" : "Student"}--
                </option>
                {(moduleAssignmentForm.type === "lecturer" ? lecturers : students)?.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.firstName} {u.lastName}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>
          </Col>
        </Row>

        <Row>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Course</Form.Label>
              <Form.Select
                value={moduleAssignmentForm.courseId}
                onChange={(e) =>
                  setModuleAssignmentForm({ 
                    ...moduleAssignmentForm, 
                    courseId: e.target.value,
                    moduleIds: [] // clear previously selected modules
                  })
                }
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
              <Form.Label>Modules</Form.Label>
              <Form.Select
                multiple
                value={moduleAssignmentForm.moduleIds || []}
                onChange={(e) => {
                  const selected = Array.from(e.target.selectedOptions, (opt) => opt.value);
                  setModuleAssignmentForm({ ...moduleAssignmentForm, moduleIds: selected });
                }}
                required
                disabled={!moduleAssignmentForm.courseId}
              >
                {modules
                  .filter((m) => m.courseId === moduleAssignmentForm.courseId)
                  .map((module) => (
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
