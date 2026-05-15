import React from "react";

const students = [
  { id: 1, name: "Aman", marks: 85, course: "BCA", attendance: 92 },
  { id: 2, name: "Riya", marks: 45, course: "BCA", attendance: 78 },
  { id: 3, name: "Karan", marks: 72, course: "BBA", attendance: 55 },
  { id: 4, name: "Neha", marks: 30, course: "BCA", attendance: 95 },
  { id: 5, name: "Arjun", marks: 92, course: "BBA", attendance: 40 },
  { id: 6, name: "Sonia", marks: 55, course: "BCA", attendance: 65 }
];

const Dashboard = () => {
  return (
    <>
      <h2>Student Result Dashboard</h2>

      {/* TABLE */}
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Name</th>
            <th>Course</th>
            <th>Marks</th>
            <th>Attendance</th>
            <th>Final Status</th>
          </tr>
        </thead>

        <tbody>
          {students.map((s) => {
            const status =
              s.marks < 50
                ? "Fail"
                : s.marks > 50 && s.attendance > 60
                  ? "Pass"
                  : "Attendance Shortage";

            return (
              <tr
                key={s.id}
                style={{
                  color:
                    status === "Fail"
                      ? "red"
                      : status === "Attendance Shortage"
                        ? "orange"
                        : s.marks > 80
                          ? "green"
                          : "black"
                }}
              >
                <td>{s.name}</td>
                <td>{s.course}</td>
                <td>{s.marks}</td>
                <td>{s.attendance}%</td>
                <td>{status}</td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {/* STATISTICS */}
      <h3>Statistics</h3>
      <p>Total Students: {students.length}</p>

      <p>
        Class Average:{" "}
        {(
          students.reduce((sum, s) => sum + s.marks, 0) /
          students.length
        ).toFixed(2)}
      </p>

      {/* DEAN'S LIST */}
      <h3>Dean's List</h3>
      {students.filter((s) => s.marks > 85).length > 0 ? (
        students
          .filter((s) => s.marks > 85)
          .map((s) => <p key={s.id}>{s.name}</p>)
      ) : (
        <p>No students currently qualify for the Dean's List.</p>
      )}

      {/* BCA HONORS */}
      <h3>BCA Honors (Passed Students)</h3>
      {students
        .filter((s) => s.course === "BCA" && s.marks > 50)
        .map((s) => (
          <p key={s.id}>
            {s.name} ({s.marks})
          </p>
        ))}
    </>
  );
};

export default Dashboard;
