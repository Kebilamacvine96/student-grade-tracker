// 1. Data Structure: Array to store student objects
let students = [];

// 2. Select DOM Elements
const nameInput = document.getElementById('studentName');
const gradeInput = document.getElementById('studentGrade');
const addBtn = document.getElementById('addBtn');
const tableBody = document.getElementById('studentTableBody');
const averageDisplay = document.getElementById('averageDisplay');

// 3. Main function to add a student
function addStudent() {
    const name = nameInput.value.trim();
    const grade = parseFloat(gradeInput.value);

    // Validation Rules
    if (name === "" || isNaN(grade) || grade < 0 || grade > 100) {
        alert("Please enter a valid name and a grade between 0 and 100.");
        return;
    }

    // Create student object
    const newStudent = {
        id: Date.now(), // Unique ID based on timestamp
        name: name,
        grade: grade
    };

    // Update Data
    students.push(newStudent);

    // Clear inputs and refresh the UI
    nameInput.value = "";
    gradeInput.value = "";
    updateUI();
}

// 4. Function to remove a student
function deleteStudent(id) {
    // Filter the array: keep everyone EXCEPT the student with this ID
    students = students.filter(student => student.id !== id);
    updateUI();
}

// 5. Function to update the display (The "Render" function)
function updateUI() {
    // Clear the current table rows
    tableBody.innerHTML = "";

    let totalGrade = 0;

    // Loop through array and build the HTML
    students.forEach(student => {
        totalGrade += student.grade;

        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.grade}</td>
            <td><button class="delete-btn" onclick="deleteStudent(${student.id})">Delete</button></td>
        `;
        tableBody.appendChild(row);
    });

    // Calculate Average
    const average = students.length > 0 ? (totalGrade / students.length).toFixed(2) : 0;
    averageDisplay.innerText = average;
}

// 6. Event Listener for the Add Button
addBtn.addEventListener('click', addStudent);