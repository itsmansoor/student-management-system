import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="bg-blue-600 text-white px-6 py-4 flex justify-between ">
      <h1 className="font-bold text-xl">Student Dashboard</h1>

      <div className="flex gap-4">
        <Link className="hover:underline" to="/students">
          Students
        </Link>

        <Link className="hover:underline" to="/add">
          Add Student
        </Link>
      </div>
    </div>
  );
}

export default Navbar;