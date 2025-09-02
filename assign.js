/*how many rows before scrollbar */
const ROW_THRESHOLD = 6;

window.addEventListener('DOMContentLoaded', () => {
  loadStudents();


  document.getElementById('addBtn').addEventListener('click', addStudent);
    }
  );

// load from localStorage 
function loadStudents(){
  const students = JSON.parse(localStorage.getItem('students')) || [];
  students.forEach(s => addRow(s));
  updateTableScroll();
}

// add new student 
function addStudent(){
  const name = document.getElementById('name').value.trim();
  const studentId = document.getElementById('studentId').value.trim();
  const roll = document.getElementById('roll').value.trim();
  const contact = document.getElementById('contact').value.trim();

  // VALIDATION
  if(!/^[a-zA-Z ]+$/.test(name)){
    alert('Name must contain only letters and spaces');
    return;
     }
  
     if(!/^[0-9]+$/.test(studentId)){
    alert('Student ID must be numeric');
    return;
     }
  
     if(!/^[0-9]+$/.test(roll)){
    alert('Roll No must be numeric');
    return;
     }

  if(!/^[0-9]{10,}$/.test(contact)){
    alert('Contact number must be at least 10 digits');
    return;
     }

  const student = { name, studentId, roll, contact };

  // save to localStorage
  const students = JSON.parse(localStorage.getItem('students')) || [];
  students.push(student);
  localStorage.setItem('students', JSON.stringify(students));

  addRow(student);


  document.getElementById('name').value = '';
  document.getElementById('studentId').value = '';
  document.getElementById('roll').value = '';
  document.getElementById('contact').value = '';

  updateTableScroll();
}

// create  tbody row
function addRow(student){
  const tbody = document.querySelector('#studentTable tbody');
  const tr = document.createElement('tr');

  tr.innerHTML = `
    <td>${escapeHtml(student.name)}</td>
    <td>${escapeHtml(student.studentId)}</td>
    <td>${escapeHtml(student.roll)}</td>
    <td>${escapeHtml(student.contact)}</td>
    <td>
      <button class="action-btn edit" onclick="editRow(this)">Edit</button>
      <button class="action-btn delete" onclick="deleteRow(this)">Delete</button>
    </td>
  `;

  tbody.appendChild(tr);
}

// delete row + update storage
function deleteRow(btn){
  const row = btn.closest('tr');
  const id = row.cells[1].innerText;

  let students = JSON.parse(localStorage.getItem('students')) || [];
  students = students.filter(s => s.studentId !== id);
  localStorage.setItem('students', JSON.stringify(students));

  row.remove();
  updateTableScroll();
      }

// edit: populate form and remove original record 
function editRow(btn){
  const row = btn.closest('tr');
  document.getElementById('name').value = row.cells[0].innerText;
  document.getElementById('studentId').value = row.cells[1].innerText;
  document.getElementById('roll').value = row.cells[2].innerText;
  document.getElementById('contact').value = row.cells[3].innerText;

  // remove from storage + DOM
  const id = row.cells[1].innerText;
  let students = JSON.parse(localStorage.getItem('students')) || [];
  students = students.filter(s => s.studentId !== id);
  localStorage.setItem('students', JSON.stringify(students));

  row.remove();
  updateTableScroll();
}

//----- dynamic vertical scrollbar ------//
function updateTableScroll(){
  const wrapper = document.getElementById('tableWrapper');
  const rowCount = document.querySelectorAll('#studentTable tbody tr').length;

  if(rowCount > ROW_THRESHOLD){
    wrapper.classList.add('scroll'); // enables vertical scrolling 
     }

   else {
    wrapper.classList.remove('scroll');

  }
}

/* small helper to avoid XSS when inserting text */
function escapeHtml(text){
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}