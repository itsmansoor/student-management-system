import axios from "axios";
import { useNavigate } from "react-router-dom";
const StudentCard = ({ student, fetchStudents }) => {
  const deleteStudent = async () => {
    await axios.delete(`http://127.0.0.1:8000/students/${student.id}`);
    fetchStudents();
  };
   const navigate = useNavigate();
  return (
   <div className="p-6 grid gap-4">
  {student.map((s) => (
    <div
      key={s.id}
      className="bg-white shadow-md rounded-xl p-4 flex justify-between items-center"
    >
      <div>
        <h2 className="font-bold text-lg">{s.name}</h2>
        <p className="text-gray-600">{s.email}</p>
        <p className="text-gray-500">Age: {s.age}</p>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => navigate(`/edit/${s.id}`)}
          className="bg-yellow-500 text-white px-3 py-1 rounded"
        >
          Edit
        </button>

        <button
          onClick={() => deleteStudent(s.id)}
          className="bg-red-500 text-white px-3 py-1 rounded"
        >
          Delete
        </button>
      </div>
    </div>
  ))}
</div>
  );
};

export default StudentCard;