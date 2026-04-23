# 📋 Task Management API

A simple backend project to manage tasks using **Node.js, Express, and MySQL**.

---

## 🚀 Features

* Create Task
* Get All Tasks
* Get Single Task
* Update Task
* Delete Task
* Manage task status, priority, and deadline

---

## 🛠️ Tech Stack

* Node.js
* Express.js
* MySQL

---

## ⚙️ Setup

### Install dependencies

```id="u6r3qp"
npm install
```

### Run server

```id="y9z8d2"
node server.js
```

Server runs on:
👉 http://localhost:3000

---

## 🗄️ Database Setup

```sql id="9k2e7a"
CREATE DATABASE task_management;
USE task_management;

CREATE TABLE task(
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(100),
    description TEXT,
    category VARCHAR(50),
    priority VARCHAR(20),
    deadline DATE,
    status VARCHAR(20)
);
```

---

## 📦 API Endpoints

* POST /task → Create Task
* GET /task → Get All Tasks
* GET /task/:id → Get Single Task
* PUT /task/:id → Update Task
* DELETE /task/:id → Delete Task

---

## 📬 Sample JSON

```json id="t0mvyg"
{
  "title": "Complete project",
  "description": "Finish task management API",
  "category": "Work",
  "priority": "high",
  "deadline": "2026-04-25",
  "status": "pending"
}
```

---

## 📌 Notes

* Status values: `pending`, `in-progress`, `completed`, `cancelled`
* Priority values: `low`, `medium`, `high`
* Make sure MySQL is running

---

## 👨‍💻 Author

Dhanush Maurya
