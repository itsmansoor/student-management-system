from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session
from database import SessionLocal, engine
from models import Base, Student
from schemas import StudentCreate
from fastapi.middleware.cors import CORSMiddleware
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

Base.metadata.create_all(bind=engine)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.get("/")
def home():
    return {"message": "Database Connected Successfully"}


@app.post("/students")
def create_student(student: StudentCreate, db: Session = Depends(get_db)):
    new_student = Student(
        name=student.name,
        age=student.age,
        email=student.email
    )

    db.add(new_student)
    db.commit()
    db.refresh(new_student)

    return {
        "message": "Student Added Successfully",
        "student": {
            "id": new_student.id,
            "name": new_student.name,
            "age": new_student.age,
            "email": new_student.email
        }
    }

@app.get("/students")
def get_students(db: Session = Depends(get_db)):
    students = db.query(Student).all()
    return students


@app.put("/students/{student_id}")
def update_student(student_id: int, student: StudentCreate, db: Session = Depends(get_db)):
    db_student = db.query(Student).filter(Student.id == student_id).first()

    if not db_student:
        return {"error": "Student not found"}

    db_student.name = student.name
    db_student.age = student.age
    db_student.email = student.email

    db.commit()
    db.refresh(db_student)

    return {
        "message": "Student updated successfully",
        "student": db_student
    }


@app.delete("/students/{student_id}")
def delete_student(student_id: int, db: Session = Depends(get_db)):
    db_student = db.query(Student).filter(Student.id == student_id).first()

    if not db_student:
        return {"error": "Student not found"}

    db.delete(db_student)
    db.commit()

    return {
        "message": "Student deleted successfully"
    }