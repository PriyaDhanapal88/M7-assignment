const form = document.getElementById('addForm');
const idInput = document.getElementById('id');
const nameInput = document.getElementById('name');
const extInput = document.getElementById('extension');
const emailInput = document.getElementById('email');
const deptInput = document.getElementById('department');
const empTable = document.querySelector('#employees tbody');
const empCountOutput = document.getElementById('empCount');

let employeeCount = 0;

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const id = idInput.value.trim();
  const name = nameInput.value.trim();
  const ext = extInput.value.trim();
  const email = emailInput.value.trim();
  const dept = deptInput.value;

  if (!/^\d{8}$/.test(id)) {
    alert('Employee ID must be 8 digits.');
    idInput.focus();
    return;
  }

  if (!/^\d{4}$/.test(ext)) {
    alert('Extension must be 4 digits.');
    extInput.focus();
    return;
  }

  const row = empTable.insertRow();
  row.insertCell().textContent = id;
  row.insertCell().textContent = name;
  row.insertCell().textContent = ext;
  row.insertCell().textContent = email;
  row.insertCell().textContent = dept;

  const deleteCell = row.insertCell();
  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'X';
  deleteBtn.className = 'btn btn-danger btn-sm';
  deleteBtn.setAttribute('aria-label', 'Delete employee');
  deleteCell.appendChild(deleteBtn);

  form.reset();
  idInput.focus();

  employeeCount++;
  empCountOutput.textContent = employeeCount;
});

empTable.addEventListener('click', (e) => {
  if (e.target.tagName === 'BUTTON') {
    if (confirm('Are you sure you want to delete this employee?')) {
      const row = e.target.closest('tr');
      row.remove();
      employeeCount--;
      empCountOutput.textContent = employeeCount;
    }
  }
});