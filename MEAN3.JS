let students = [
  { name: "Ahmed", attendance: 80, mid: 15, final: 40, tasks: 20, bonus: 0 },
  { name: "Mona",  attendance: 90, mid: 18, final: 60, tasks: 30, bonus: 0 },
  { name: "Zezo",  attendance: 30, mid: 10, final: 20, tasks: 20, bonus: 0 }
];
function calculateTotal(student) {
  return student.mid + student.final + student.tasks;
}
function getRowColor(finalGrade) {
  if (finalGrade >= 90) return "gold";
  if (finalGrade >= 60) return "lightgreen";
  return "lightcoral";
}
function isValidStudent(student) {
  let values = [student.attendance, student.mid, student.final, student.tasks];

  for (let v of values) {
    if (v === null || v === undefined) return false;
    if (typeof v !== "number") return false;
    if (v < 0 || v > 100) return false;
  }
  return true;
}
function renderTable() {
  let body = document.getElementById("tableBody");
  body.innerHTML = "";

  students.forEach((student, index) => {
    if (!isValidStudent(student)) return;

    let total = calculateTotal(student);
    let finalGrade = total + student.bonus;
    let color = getRowColor(finalGrade);

    body.innerHTML += `
      <tr style="background:${color}">
        <td>${student.name}</td>
        <td>${student.attendance}</td>
        <td>${student.mid}</td>
        <td>${student.final}</td>
        <td>${student.tasks}</td>
        <td>${total}</td>
        <td>${student.bonus}</td>
        <td>${finalGrade}</td>
        <td>
          <button onclick="addBonus(${index})">Add Bonus</button>
          <button onclick="showDetails(${index})">Details</button>
        </td>
      </tr>
    `;
  });
}
function addBonus(index) {
  let value = Number(prompt("Enter bonus"));

  if (isNaN(value) || value < 0) {
    alert("Invalid bonus value");
    return;
  }

  let student = students[index];
  let total = calculateTotal(student);

  if (total + student.bonus + value > 100) {
    alert("Final grade cannot exceed 100");
    return;
  }

  student.bonus += value;
  renderTable();
}
function showDetails(index) {
  let s = students[index];

  alert(
    `Name: ${s.name}
Attendance: ${s.attendance}
Mid: ${s.mid}
Final: ${s.final}
Tasks: ${s.tasks}
Bonus: ${s.bonus}`
  );
}

renderTable();


























