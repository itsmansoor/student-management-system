import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/students").then((res) => {
      const student = res.data.find((s) => s.id == id);
      if (student) {
        setName(student.name);
        setAge(student.age);
        setEmail(student.email);
      }
    });
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();

    await axios.put(`http://127.0.0.1:8000/students/${id}`, {
      name,
      age: Number(age),
      email,
    });

    navigate("/students");
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <form
        onSubmit={handleUpdate}
        className="bg-white p-8 rounded-xl shadow-md w-96"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">
          Edit Student
        </h2>

        <input
          className="w-full border p-2 mb-4 rounded"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="w-full border p-2 mb-4 rounded"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />

        <input
          className="w-full border p-2 mb-4 rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700">
          Update Student
        </button>
      </form>
    </div>
  );
}

export default EditStudent;