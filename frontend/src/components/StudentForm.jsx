import { useState } from "react";
import axios from "axios";

const StudentForm = ({ fetchStudents }) => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.post("http://127.0.0.1:8000/students", {
      name,
      age: Number(age),
      email,
    });

    setName("");
    setAge("");
    setEmail("");

    fetchStudents();
  };

  return (
   <form onSubmit={handleSubmit} className="max-w-md mx-auto mt-10 bg-white p-6 shadow rounded-xl">
  <h2 className="text-xl font-bold mb-4">Add Student</h2>

  <input
    className="w-full border p-2 mb-3"
    placeholder="Name"
    onChange={(e) => setName(e.target.value)}
  />

  <input
    className="w-full border p-2 mb-3"
    placeholder="Age"
    onChange={(e) => setAge(e.target.value)}
  />

  <input
    className="w-full border p-2 mb-3"
    placeholder="Email"
    onChange={(e) => setEmail(e.target.value)}
  />

  <button className="bg-blue-600 text-white px-4 py-2 rounded w-full">
    Submit
  </button>
</form>
  );
};

export default StudentForm;