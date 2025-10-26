document.addEventListener("DOMContentLoaded", showStudents);
document.getElementById("studentForm").addEventListener("submit", addStudent);

function addStudent(e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const roll = document.getElementById("roll").value;
  const course = document.getElementById("course").value;
  const marks = document.getElementById("marks").value;

  const student = { name, roll, course, marks };
  let students = JSON.parse(localStorage.getItem("students")) || [];
  students.push(student);

  localStorage.setItem("students", JSON.stringify(students));
  showStudents();
  document.getElementById("studentForm").reset();
}

function showStudents() {
  let students = JSON.parse(localStorage.getItem("students")) || [];
  const tbody = document.querySelector("#studentTable tbody");
  tbody.innerHTML = "";

  students.forEach((student, index) => {
    const row = `
      <tr>
        <td>${student.name}</td>
        <td>${student.roll}</td>
        <td>${student.course}</td>
        <td>${student.marks}</td>
        <td>
          <button onclick="editStudent(${index})">Edit</button>
          <button onclick="deleteStudent(${index})">Delete</button>
        </td>
      </tr>`;
    tbody.innerHTML += row;
  });
}

function deleteStudent(index) {
  let students = JSON.parse(localStorage.getItem("students")) || [];
  students.splice(index, 1);
  localStorage.setItem("students", JSON.stringify(students));
  showStudents();
}

function editStudent(index) {
  let students = JSON.parse(localStorage.getItem("students")) || [];
  const s = students[index];
  document.getElementById("name").value = s.name;
  document.getElementById("roll").value = s.roll;
  document.getElementById("course").value = s.course;
  document.getElementById("marks").value = s.marks;

  deleteStudent(index);
}
