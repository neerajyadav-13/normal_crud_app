function StudentTable({ students, loading, onEdit, onDelete }) {
  return (
    <section className="panel students-panel">
      <div className="panel-heading">
        <h2>Students</h2>
      </div>

      {loading ? (
        <div className="empty-state">Loading students...</div>
      ) : students.length === 0 ? (
        <div className="empty-state">No students added yet.</div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Roll No.</th>
                <th>Course</th>
                <th>Year</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student._id}>
                  <td data-label="Name">{student.name}</td>
                  <td data-label="Email">{student.email}</td>
                  <td data-label="Roll No.">{student.rollNumber}</td>
                  <td data-label="Course">{student.course}</td>
                  <td data-label="Year">{student.year}</td>
                  <td data-label="Actions">
                    <div className="action-row">
                      <button
                        type="button"
                        className="small-button edit-button"
                        onClick={() => onEdit(student)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="small-button delete-button"
                        onClick={() => onDelete(student._id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default StudentTable;
