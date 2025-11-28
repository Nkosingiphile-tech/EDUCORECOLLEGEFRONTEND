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


🚀 How to Run the Frontend

Follow the steps below to set up and run the EduCore Frontend on your local machine.

1. Clone the Repository

Begin by cloning the project and navigating into the folder:

git clone https://github.com/your-username/your-frontend-repo.git
cd your-frontend-repo

2. Install Project Dependencies

Ensure you have Node.js and npm (or Yarn) installed.

Install dependencies with:

npm install


or

yarn install

3. Configure Environment Variables

Create a .env file in the project root.

Example:

VITE_API_BASE_URL=http://localhost:5000/api


Make sure the URL points to your running backend API.

4. Start the Development Server

Run the application in development mode:

npm run dev


or

yarn dev


This will start the frontend locally.

5. Access the Application

Once the server is running, open your browser and visit:

http://localhost:5173


(or whatever port is shown in your terminal)

6. Build for Production (Optional)

To create an optimized production build:

npm run build

7. Preview Production Build (Optional)

To preview the final build locally:

npm run preview
