# 🚀 Student Management System (Full Stack CRUD App)

A full-stack web application built with **FastAPI**, **React**, and **MySQL** that performs complete CRUD (Create, Read, Update, Delete) operations.

# Visit Site https://itsmansoor.github.io/student-management-system/
---

## 📌 Live Features

- ➕ Add new students
- 📋 View all students
- ✏️ Update student details
- ❌ Delete students
- ⚡ Fast REST API using FastAPI
- 🔗 Frontend-Backend integration
- 🗄️ MySQL database support

---

## 🛠 Tech Stack

### Backend
- FastAPI
- Python
- SQLAlchemy
- MySQL
- Uvicorn

### Frontend
- React
- Axios
- React Router
- Tailwind CSS (optional styling)

---

## 📂 Project Structure

student-management-system/
│
├── backend/
│ ├── main.py
│ ├── database.py
│ ├── models.py
│ ├── env/
│
├── frontend/
│ ├── src/
│ ├── components/
│ ├── pages/
│
└── README.md


---

## ⚙️ Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv env

# Activate environment
env\Scripts\activate   # Windows

# Install dependencies
pip install fastapi uvicorn sqlalchemy pymysql

# Run server
uvicorn main:app --reload

Frontend Setup
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev

| Method | Endpoint       | Description      |
| ------ | -------------- | ---------------- |
| GET    | /students      | Get all students |
| POST   | /students      | Create student   |
| PUT    | /students/{id} | Update student   |
| DELETE | /students/{id} | Delete student   |


👨‍💻 Author

Muhammad Mansoor

GitHub: https://github.com/itsmansoor
Project: Student Management System

⭐ Support

If you like this project:

Give it a ⭐ on GitHub
Share it with others
Follow for more projects
