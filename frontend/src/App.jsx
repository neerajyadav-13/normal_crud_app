import { useEffect, useState } from "react";
import api from "./api";
import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";
import Message from "./components/Message";

const emptyForm = {
  name: "",
  email: "",
  rollNumber: "",
  course: "",
  year: ""
};

function App() {
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState(emptyForm);
  const [editingStudent, setEditingStudent] = useState(null);
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const showMessage = (type, text) => {
    setMessage({ type, text });
    window.setTimeout(() => setMessage(null), 3000);
  };

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const response = await api.get("/students");
      setStudents(response.data.data);
    } catch (error) {
      showMessage("error", error.response?.data?.message || "Unable to load students");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((currentData) => ({
      ...currentData,
      [name]: value
    }));
  };

  const resetForm = () => {
    setFormData(emptyForm);
    setEditingStudent(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const payload = {
      ...formData,
      year: Number(formData.year)
    };

    try {
      setSaving(true);

      if (editingStudent) {
        const response = await api.put(`/students/${editingStudent._id}`, payload);
        setStudents((currentStudents) =>
          currentStudents.map((student) =>
            student._id === editingStudent._id ? response.data.data : student
          )
        );
        showMessage("success", "Student updated successfully");
      } else {
        const response = await api.post("/students", payload);
        setStudents((currentStudents) => [response.data.data, ...currentStudents]);
        showMessage("success", "Student added successfully");
      }

      resetForm();
    } catch (error) {
      showMessage("error", error.response?.data?.message || "Unable to save student");
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (student) => {
    setEditingStudent(student);
    setFormData({
      name: student.name,
      email: student.email,
      rollNumber: student.rollNumber,
      course: student.course,
      year: String(student.year)
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (studentId) => {
    const shouldDelete = window.confirm("Delete this student?");

    if (!shouldDelete) {
      return;
    }

    try {
      await api.delete(`/students/${studentId}`);
      setStudents((currentStudents) =>
        currentStudents.filter((student) => student._id !== studentId)
      );
      showMessage("success", "Student deleted successfully");

      if (editingStudent?._id === studentId) {
        resetForm();
      }
    } catch (error) {
      showMessage("error", error.response?.data?.message || "Unable to delete student");
    }
  };

  return (
    <main className="app-shell">
      <section className="page-header">
        <div>
          <p className="eyebrow">Student Management</p>
          <h1>CRUD Dashboard</h1>
        </div>
        <div className="stat-pill">
          <span>{students.length}</span>
          <small>Total Students</small>
        </div>
      </section>

      <Message message={message} />

      <section className="content-grid">
        <StudentForm
          formData={formData}
          editingStudent={editingStudent}
          saving={saving}
          onChange={handleChange}
          onSubmit={handleSubmit}
          onCancel={resetForm}
        />

        <StudentTable
          students={students}
          loading={loading}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </section>
    </main>
  );
}

export default App;
