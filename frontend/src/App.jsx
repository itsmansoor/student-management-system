import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import StudentList from "./pages/StudentList";
import AddStudent from "./pages/AddStudent";
import EditStudent from "./pages/EditStudent";
import Navbar from "./components/Navbar";
function App() {
  return (
    <BrowserRouter>
    <Navbar/>
      <Routes>

        {/* Redirect "/" to /students */}
        <Route path="/" element={<Navigate to="/students" />} />

        <Route path="/students" element={<StudentList />} />
        <Route path="/add" element={<AddStudent />} />
        <Route path="/edit/:id" element={<EditStudent />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;