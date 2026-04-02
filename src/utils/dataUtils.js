import axios from "axios";

const API_BASE = "http://localhost:5026/api"; // Change if your backend runs on a different port

// Helper to get JWT token from localStorage
const getAuthHeader = () => {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
};

// ==========================================
// DEPARTMENTS (NEW)
// ==========================================
export const fetchDepartments = async () => {
  const res = await axios.get(`${API_BASE}/admin/departments`, {
    headers: getAuthHeader(),
  });
  return res.data;
};

export const addDepartment = async (department) => {
  const res = await axios.post(`${API_BASE}/admin/departments`, department, {
    headers: getAuthHeader(),
  });
  return res.data;
};

export const updateDepartment = async (id, department) => {
  await axios.put(`${API_BASE}/admin/departments/${id}`, department, {
    headers: getAuthHeader(),
  });
};

export const deleteDepartment = async (id) => {
  await axios.delete(`${API_BASE}/admin/departments/${id}`, {
    headers: getAuthHeader(),
  });
};

// ==========================================
// STUDENTS
// ==========================================
export const fetchStudents = async () => {
  const res = await axios.get(`${API_BASE}/admin/students`, {
    headers: getAuthHeader(),
  });
  return res.data;
};

export const addStudent = async (student) => {
  const res = await axios.post(`${API_BASE}/admin/students`, student, {
    headers: getAuthHeader(),
  });
  return res.data;
};

export const updateStudent = async (id, student) => {
  await axios.put(`${API_BASE}/admin/students/${id}`, student, {
    headers: getAuthHeader(),
  });
};

export const deleteStudent = async (id) => {
  await axios.delete(`${API_BASE}/admin/students/${id}`, {
    headers: getAuthHeader(),
  });
};

export const searchStudents = async (query) => {
  const res = await axios.get(`${API_BASE}/admin/students/search?query=${encodeURIComponent(query)}`, {
    headers: getAuthHeader(),
  });
  return res.data;
};

// ==========================================
// LECTURERS
// ==========================================
export const fetchLecturers = async () => {
  const res = await axios.get(`${API_BASE}/admin/lecturers`, {
    headers: getAuthHeader(),
  });
  return res.data;
};

export const addLecturer = async (lecturer) => {
  const res = await axios.post(`${API_BASE}/admin/lecturers`, lecturer, {
    headers: getAuthHeader(),
  });
  return res.data;
};

export const updateLecturer = async (id, lecturer) => {
  await axios.put(`${API_BASE}/admin/lecturers/${id}`, lecturer, {
    headers: getAuthHeader(),
  });
};

export const deleteLecturer = async (id) => {
  await axios.delete(`${API_BASE}/admin/lecturers/${id}`, {
    headers: getAuthHeader(),
  });
};

export const searchLecturers = async (query) => {
  const res = await axios.get(`${API_BASE}/admin/lecturers/search?query=${encodeURIComponent(query)}`, {
    headers: getAuthHeader(),
  });
  return res.data;
};

// ==========================================
// COURSES
// ==========================================
export const fetchCourses = async () => {
  const res = await axios.get(`${API_BASE}/admin/courses`, {
    headers: getAuthHeader(),
  });
  return res.data;
};

export const addCourse = async (course) => {
  const res = await axios.post(`${API_BASE}/admin/courses`, course, {
    headers: getAuthHeader(),
  });
  return res.data;
};

export const updateCourse = async (id, course) => {
  await axios.put(`${API_BASE}/admin/courses/${id}`, course, {
    headers: getAuthHeader(),
  });
};

export const deleteCourse = async (id) => {
  await axios.delete(`${API_BASE}/admin/courses/${id}`, {
    headers: getAuthHeader(),
  });
};

export const assignLecturerToCourse = async (courseId, lecturerId) => {
  await axios.post(`${API_BASE}/admin/courses/${courseId}/assign-lecturer/${lecturerId}`, {}, {
    headers: getAuthHeader(),
  });
};

export const assignStudentToCourse = async (courseId, studentId) => {
  await axios.post(`${API_BASE}/admin/courses/${courseId}/assign-student/${studentId}`, {}, {
    headers: getAuthHeader(),
  });
};

export const getStudentsInCourse = async (courseId) => {
  const res = await axios.get(`${API_BASE}/admin/courses/${courseId}/students`, {
    headers: getAuthHeader(),
  });
  return res.data;
};

export const getCoursesOfStudent = async (studentId) => {
  const res = await axios.get(`${API_BASE}/admin/students/${studentId}/courses`, {
    headers: getAuthHeader(),
  });
  return res.data;
};

// ==========================================
// MODULES
// ==========================================
export const fetchModules = async () => {
  const res = await fetch(`${API_BASE}/admin/modules`, {
    headers: getAuthHeader(),
  });
  if (!res.ok) throw new Error("Failed to fetch modules");
  const data = await res.json();
 
  return data.map(m => ({
    id: m.id, 
    moduleName: m.moduleName,
    moduleCode: m.moduleCode,
    description: m.description,
    courseId: m.courseId,
  }));
};

export const addModule = async (module) => {
  const res = await axios.post(`${API_BASE}/admin/modules`, module, {
    headers: getAuthHeader(),
  });
  return res.data;
};

export const updateModule = async (id, module) => {
  await axios.put(`${API_BASE}/admin/modules/${id}`, module, {
    headers: getAuthHeader(),
  });
};

export const deleteModule = async (id) => {
  await axios.delete(`${API_BASE}/admin/modules/${id}`, {
    headers: getAuthHeader(),
  });
};

export const assignLecturerToModule = async (moduleId, lecturerId) => {
  const res = await fetch(`${API_BASE}/admin/modules/${moduleId}/assign-lecturer/${lecturerId}`, {
    method: "POST",
    headers: getAuthHeader(),
  });
  if (!res.ok) throw new Error("Failed to assign lecturer to module");
};

export const assignStudentToModule = async (moduleId, studentId) => {
  const res = await fetch(`${API_BASE}/admin/modules/${moduleId}/assign-student/${studentId}`, {
    method: "POST",
    headers: getAuthHeader(),
  });
  if (!res.ok) throw new Error("Failed to assign student to module");
};

// ==========================================
// AUTH & PASSWORD
// ==========================================
export const login = async (email, password) => {
  const res = await axios.post(`${API_BASE}/auth/login`, { email, password });
  localStorage.setItem("token", res.data.token);
  return res.data;
};

export const forgotPassword = async (email) => {
  await axios.post(`${API_BASE}/password/forgot`, { email });
};

export const resetPassword = async (email, token, newPassword) => {
  await axios.post(`${API_BASE}/password/reset`, { email, token, newPassword });
};