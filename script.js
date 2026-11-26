// Array to store employee objects
let employees = [];

// DOM Elements
const employeeForm = document.getElementById("employeeForm");
const nameInput = document.getElementById("empName");
const emailInput = document.getElementById("empEmail");
const deptInput = document.getElementById("empDept");
const salaryInput = document.getElementById("empSalary");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const salaryError = document.getElementById("salaryError");

const employeeList = document.getElementById("employeeList");
const totalEmployeesEl = document.getElementById("totalEmployees");
const avgSalaryEl = document.getElementById("avgSalary");
const highestSalaryEl = document.getElementById("highestSalary");

// Clear individual field errors immediately when user types (input event)
nameInput.addEventListener("input", () => (nameError.textContent = ""));
emailInput.addEventListener("input", () => (emailError.textContent = ""));
salaryInput.addEventListener("input", () => (salaryError.textContent = ""));

// Handle Form Submission
employeeForm.addEventListener("submit", function (event) {
  // Prevent default page reload
  event.preventDefault();

  // Read form values
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const department = deptInput.value;
  const salary = Number(salaryInput.value);

  // Validate inputs
  if (!validateForm(name, email, salary)) {
    return;
  }

  // Create employee object
  const newEmployee = {
    id: Date.now(), // Unique ID for reliable deletion
    name: name,
    email: email,
    department: department,
    salary: salary,
  };

  // Store inside array
  employees.push(newEmployee);

  // Reset form fields
  employeeForm.reset();

  // Update UI & Statistics
  renderEmployees();
  updateStatistics();
});

// Validation Function
function validateForm(name, email, salary) {
  let isValid = true;

  nameError.textContent = "";
  emailError.textContent = "";
  salaryError.textContent = "";

  if (name === "") {
    nameError.textContent = "Employee name cannot be empty.";
    isValid = false;
  }

  if (email === "") {
    emailError.textContent = "Email cannot be empty.";
    isValid = false;
  } else if (!email.includes("@") || !email.includes(".")) {
    emailError.textContent = "Please enter a valid email address.";
    isValid = false;
  }

  if (!salary || salary <= 0) {
    salaryError.textContent = "Salary must be greater than 0.";
    isValid = false;
  }

  return isValid;
}

// Render Employee Cards Dynamically
function renderEmployees() {
  employeeList.innerHTML = "";

  if (employees.length === 0) {
    employeeList.innerHTML = `<p class="empty-msg">No employees registered yet.</p>`;
    return;
  }

  employees.forEach((emp) => {
    const card = document.createElement("div");
    card.classList.add("employee-card");

    card.innerHTML = `
      <div class="emp-info">
        <h4>${emp.name} <span class="badge">${emp.department}</span></h4>
        <p>Email: ${emp.email} | Salary: ₹${emp.salary.toLocaleString("en-IN")}</p>
      </div>
      <button class="btn-delete" data-id="${emp.id}">Delete</button>
    `;

    employeeList.appendChild(card);
  });
}

// Delete Employee (Event Delegation on employeeList)
employeeList.addEventListener("click", function (event) {
  if (event.target.classList.contains("btn-delete")) {
    const idToDelete = Number(event.target.getAttribute("data-id"));

    // Filter out the deleted employee
    employees = employees.filter((emp) => emp.id !== idToDelete);

    // Refresh UI and Stats
    renderEmployees();
    updateStatistics();
  }
});

// Calculate & Update Statistics
function updateStatistics() {
  const total = employees.length;
  totalEmployeesEl.textContent = total;

  if (total === 0) {
    avgSalaryEl.textContent = "₹0";
    highestSalaryEl.textContent = "₹0";
    return;
  }

  let sum = 0;
  let highest = employees[0].salary;

  employees.forEach((emp) => {
    sum += emp.salary;
    if (emp.salary > highest) {
      highest = emp.salary;
    }
  });

  const average = Math.round(sum / total);

  avgSalaryEl.textContent = `₹${average.toLocaleString("en-IN")}`;
  highestSalaryEl.textContent = `₹${highest.toLocaleString("en-IN")}`;
}   