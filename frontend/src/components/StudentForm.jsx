function StudentForm({
  formData,
  editingStudent,
  saving,
  onChange,
  onSubmit,
  onCancel
}) {
  return (
    <form className="panel student-form" onSubmit={onSubmit}>
      <div className="panel-heading">
        <h2>{editingStudent ? "Edit Student" : "Add Student"}</h2>
        {editingStudent && (
          <button type="button" className="ghost-button" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>

      <label>
        Name
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={onChange}
          placeholder="Enter full name"
          required
        />
      </label>

      <label>
        Email
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={onChange}
          placeholder="student@example.com"
          required
        />
      </label>

      <label>
        Roll Number
        <input
          type="text"
          name="rollNumber"
          value={formData.rollNumber}
          onChange={onChange}
          placeholder="CS-101"
          required
        />
      </label>

      <label>
        Course
        <input
          type="text"
          name="course"
          value={formData.course}
          onChange={onChange}
          placeholder="Computer Science"
          required
        />
      </label>

      <label>
        Year
        <input
          type="number"
          name="year"
          value={formData.year}
          onChange={onChange}
          placeholder="1"
          min="1"
          max="8"
          required
        />
      </label>

      <button type="submit" className="primary-button" disabled={saving}>
        {saving ? "Saving..." : editingStudent ? "Update Student" : "Add Student"}
      </button>
    </form>
  );
}

export default StudentForm;
