# 👨‍💼 Employee Management System

A **React-based Employee Management System** built using **React.js, Vite, and Tailwind CSS**. The application provides separate dashboards for administrators and employees, allowing administrators to create and manage tasks while employees can view and manage their assigned tasks.

## 📌 Project Overview

The Employee Management System is a frontend application designed to demonstrate how an employee and task management platform can be built using React.

The application provides **role-based access** for two types of users:

* **Admin** – Can access the Admin Dashboard, create tasks, and view all tasks.
* **Employee** – Can access the Employee Dashboard and view their assigned tasks.

The application uses **React Context API** for managing employee data and **localStorage** for maintaining login/session information.

## ✨ Features

### 🔐 Authentication

* Admin login
* Employee login
* Role-based dashboard access
* Login session stored using `localStorage`
* Logout functionality

### 👨‍💼 Admin Dashboard

* View admin dashboard
* Create tasks for employees
* View all tasks
* Manage employee-related task information

### 👨‍💻 Employee Dashboard

* View employee information
* View assigned tasks
* View task status
* Manage employee task information

### 📋 Task Management

Tasks can be managed based on their status, such as:

* New Tasks
* Active Tasks
* Completed Tasks
* Failed Tasks

## 🛠️ Technologies Used

* **React.js**
* **JavaScript (ES6+)**
* **Vite**
* **Tailwind CSS**
* **React Hooks**
* **Context API**
* **LocalStorage**
* **HTML5**
* **CSS3**
* **ESLint**
* **Git & GitHub**

## 🧠 React Concepts Used

This project demonstrates several important React concepts:

* Functional Components
* JSX
* `useState`
* `useEffect`
* `useContext`
* Props
* Conditional Rendering
* Component-based Architecture
* Context API
* Browser LocalStorage

## 📂 Project Structure

```text
Employee-Management-System/
│
├── public/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── Auth/
│   │   │   └── Login.jsx
│   │   │
│   │   ├── Dashboard/
│   │   │   ├── AdminDashboard.jsx
│   │   │   └── EmployeeDashboard.jsx
│   │   │
│   │   └── TaskList/
│   │
│   ├── context/
│   │   └── AuthProvider.jsx
│   │
│   ├── others/
│   │   ├── Header.jsx
│   │   ├── CreateTask.jsx
│   │   ├── AllTask.jsx
│   │   ├── NewTask.jsx
│   │   └── TaskList.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## 🔑 Login

### Admin

```text
Email: admin@example.com
Password: 123
```

Employee login is validated against employee data maintained through the application's `AuthContext`.

> **Note:** The credentials above are demo credentials for this project and should not be used in a production application.

## ▶️ How to Run

### 1. Clone the Repository

```bash
git clone https://github.com/kekanronit/Employee-Management-System.git
```

### 2. Navigate to the Project

```bash
cd Employee-Management-System
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

### 5. Open in Browser

Vite will provide a local development URL, typically:

```text
http://localhost:5173
```

## 📦 Available Scripts

```bash
npm run dev
```

Starts the Vite development server.

```bash
npm run build
```

Creates a production build.

```bash
npm run lint
```

Checks the project for ESLint issues.

```bash
npm run preview
```

Previews the production build.

The project uses React 19, Vite, and Tailwind CSS.

## 🔄 Application Flow

```text
User
  │
  ▼
Login Page
  │
  ├── Admin Login
  │       │
  │       ▼
  │   Admin Dashboard
  │       │
  │       ├── Create Task
  │       └── View All Tasks
  │
  └── Employee Login
          │
          ▼
     Employee Dashboard
          │
          ├── View Profile
          └── View Assigned Tasks
```

## 🔮 Future Improvements

The current application is primarily a frontend project. Possible improvements include:

* Connect the application to a backend
* Add a Spring Boot REST API
* Add MySQL database integration
* Add secure authentication
* Add password encryption
* Add employee CRUD operations
* Add task editing and deletion
* Add task search and filtering
* Add employee performance tracking
* Add notifications
* Add attendance management
* Add role-based authorization
* Deploy the application online

## 🎯 Learning Objectives

This project helped in developing practical knowledge of:

* React.js
* JavaScript
* Component-based development
* React Hooks
* Context API
* State management
* Props
* Conditional rendering
* LocalStorage
* Tailwind CSS
* Vite
* Frontend application architecture

## 👨‍💻 Author

**Ronit Kekan**

GitHub: [@kekanronit](https://github.com/kekanronit)

---

⭐ **If you find this project useful, consider giving the repository a star!**

**Built with React ⚛️ and JavaScript 💻**

