// Select elements
const studentForm = document.getElementById('studentForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const courseInput = document.getElementById('course');
const tableBody = document.getElementById('tableBody');
const studentId = document.getElementById('studentId');
const submitBtn = document.getElementById('submitBtn');

// Fetch students from localStorage or empty array
let students = JSON.parse(localStorage.getItem('students')) || [];

// Display all students initially
displayStudents();

// Add or update student
studentForm.addEventListener('submit', function(e) {
  e.preventDefault();

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const course = courseInput.value.trim();

  if (name === '' || email === '' || course === '') {
    alert('Please fill all fields');
    return;
  }

  // If editing existing student
  if (studentId.value) {
    const id = Number(studentId.value);
    students[id] = { name, email, course };
    studentId.value = '';
    submitBtn.textContent = 'Add Student';
  } else {
    // Adding new student
    students.push({ name, email, course });
  }

  // Save to localStorage
  localStorage.setItem('students', JSON.stringify(students));

  // Reset form
  studentForm.reset();

  // Refresh table
  displayStudents();
});

// Display students in table
function displayStudents() {
  tableBody.innerHTML = '';

  students.forEach((student, index) => {
    const row = `
      <tr>
        <td>${student.name}</td>
        <td>${student.email}</td>
        <td>${student.course}</td>
        <td>
          <button class="action-btn edit" onclick="editStudent(${index})">Edit</button>
          <button class="action-btn delete" onclick="deleteStudent(${index})">Delete</button>
        </td>
      </tr>
    `;
    tableBody.innerHTML += row;
  });
}

// Edit student
function editStudent(index) {
  const student = students[index];
  nameInput.value = student.name;
  emailInput.value = student.email;
  courseInput.value = student.course;
  studentId.value = index;
  submitBtn.textContent = 'Update Student';
}

// Delete student
function deleteStudent(index) {
  if (confirm('Are you sure you want to delete this student?')) {
    students.splice(index, 1);
    localStorage.setItem('students', JSON.stringify(students));
    displayStudents();
  }
}
