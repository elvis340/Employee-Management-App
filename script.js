function getEmployees() {
    return JSON.parse(localStorage.getItem("employees")) || [];
}

function saveEmployees(employees) {
    localStorage.setItem("employees", JSON.stringify(employees));
}

// Add
const form = document.getElementById("employeeForm");
if (form) {
    form.addEventListener("submit", function(e) {
        e.preventDefault();

        const employees = getEmployees();

        const newEmployee = {
            name: document.getElementById("name").value,
            email: document.getElementById("email").value,
            position: document.getElementById("position").value,
            phone: document.getElementById("phone").value
        };

        employees.push(newEmployee);
        saveEmployees(employees);

        alert("Employee Added!");
        form.reset();
    });
}

// Display
const table = document.getElementById("employeeTable");
if (table) {
    const employees = getEmployees();

    employees.forEach((emp, index) => {
        table.innerHTML += `
            <tr>
                <td>${emp.name}</td>
                <td>${emp.email}</td>
                <td>${emp.position}</td>
                <td>${emp.phone}</td>
                <td>
                    <button class="edit-btn" onclick="editEmployee(${index})">Edit</button>
                    <button class="delete-btn" onclick="deleteEmployee(${index})">Delete</button>
                </td>
            </tr>
        `;
    });
}

// Delete
function deleteEmployee(index) {
    const employees = getEmployees();
    employees.splice(index, 1);
    saveEmployees(employees);
    location.reload();
}

// Edit redirect
function editEmployee(index) {
    localStorage.setItem("editIndex", index);
    window.location.href = "edit_employee.html";
}

// Load edit
const editForm = document.getElementById("editForm");
if (editForm) {
    const employees = getEmployees();
    const index = localStorage.getItem("editIndex");

    const emp = employees[index];

    document.getElementById("editName").value = emp.name;
    document.getElementById("editEmail").value = emp.email;
    document.getElementById("editPosition").value = emp.position;
    document.getElementById("editPhone").value = emp.phone;

    editForm.addEventListener("submit", function(e) {
        e.preventDefault();

        employees[index] = {
            name: document.getElementById("editName").value,
            email: document.getElementById("editEmail").value,
            position: document.getElementById("editPosition").value,
            phone: document.getElementById("editPhone").value
        };

        saveEmployees(employees);
        alert("Updated!");
        window.location.href = "view_employees.html";
    });
}