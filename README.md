EduCore Frontend

EduCore is a full-stack education management system that allows administrators, lecturers, and students to manage academic tasks efficiently. This repository contains the frontend of the system.

🔐 Features & User Roles
👨‍💼 Admin

The admin can:

Log in securely using JWT authentication

Add and manage:

Lecturers

Students

Modules

Courses

Assign:

Lecturers to courses and modules

Students to courses

Automatically send an email to newly created lecturers/students containing:

Their username

A temporary password

Force users with a temporary password to update it on first login

👨‍🏫 Lecturer

Lecturers can log in to:

View courses and modules assigned to them

Create, update, or delete tasks for their modules

Manage and track tasks assigned to their students

👨‍🎓 Student

Students can log in to:

View their assigned courses and modules

View tasks created by lecturers

Update their task status (e.g., completed, in-progress)

🛠️ Technologies Used
Frontend

React / react bootstrap

JWT for user authentication

Modern UI libraries (add if applicable)

Backend

C# (.NET)

T-SQL database

Email service for sending account credentials

🔒 Authentication

The system uses JWT tokens for:

Secure user login

Role-based access control

Protecting sensitive routes
