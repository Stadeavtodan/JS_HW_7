let auditories = JSON.parse(localStorage.getItem('auditories')) || [
  {
    name: "Аудиторія 101",
    seats: 15,
    faculty: "Інформатика"
  },
  {
    name: "Аудиторія 202",
    seats: 20,
    faculty: "Математика"
  },
  {
    name: "Аудиторія 303",
    seats: 12,
    faculty: "Фізика"
  },
  {
    name: "Аудиторія 404",
    seats: 18,
    faculty: "Хімія"
  }
];

function saveToLocalStorage() {
  localStorage.setItem('auditories', JSON.stringify(auditories));
}

function displayAuditories(list = auditories) {
  const table = document.getElementById('tableAuditories');
  table.innerHTML = "";

  for (let i = 0; i < list.length; i++) {
    const aud = list[i];

    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${aud.name}</td>
      <td>${aud.seats}</td>
      <td>${aud.faculty}</td>
      <td><button onclick="editAud(${i})">Редагувати</button></td>
    `;
    table.appendChild(row);
  }
}


function displayAuditoriesByFaculty(facultyUser) {
  let auditoriesList = document.getElementById("auditoriesList");
  auditoriesList.innerHTML = "";
  for (const key in auditories) {
    if (auditories[key].faculty === facultyUser) {
      let div = document.createElement('div');
      div.innerHTML = `<h3>${auditories[key].name}</h3><p>${auditories[key].seats}, ${auditories[key].faculty}</p>`;
      auditoriesList.appendChild(div);
    }
  }
}


function displayAuditoriesForGroup(group) {
  let auditoriesList = document.getElementById("auditoriesList");
  auditoriesList.innerHTML = "";
  for (const au in auditories) {
    if (auditories[au].faculty === group.faculty && auditories[au].seats >= group.students) {
      let div = document.createElement("div");
      div.innerHTML = `<h3>${auditories[au].name}</h3><p>${auditories[au].seats}, ${auditories[au].faculty}</p>`;
      auditoriesList.appendChild(div);
    }
  }
}
const Group = {
  name: "Аудиторія 202",
  students: 20,
  faculty: "Математика"
};


function sortAuditoriesBySeats() {
  auditories.sort((a, b) => a.seats - b.seats);
  saveToLocalStorage();
  displayAuditories();
}

function sortAuditoriesByName() {
  auditories.sort((a, b) => a.name.localeCompare(b.name));
  saveToLocalStorage();
  displayAuditories();
}

function filterAuditories() {
  const faculty = document.getElementById('facultyInput').value;
  const students = parseInt(document.getElementById('studentsInput').value);

  const filtered = auditories.filter(aud =>
    (!faculty || aud.faculty === faculty) &&
    (!students || aud.seats >= students)
  );

  displayAuditories(filtered);
}


function addNew() {
  const name = document.getElementById('newName').value;
  const seats = parseInt(document.getElementById('newSeats').value);
  const faculty = document.getElementById('newFaculty').value;

  if (!name || !seats || !faculty) {
    alert('Потрібно заповнити всі поля');
    return;
  }

  const newAud = { name, seats, faculty };
  auditories.push(newAud);

  document.getElementById('newName').value = '';
  document.getElementById('newSeats').value = '';
  document.getElementById('newFaculty').value = '';

  saveToLocalStorage();
  displayAuditories();
}

function editAud(index) {
  const aud = auditories[index];

  const newName = prompt('Нова назва:', aud.name);
  const newSeats = parseInt(prompt('Нова кількість місць:', aud.seats));
  const newFaculty = prompt('Новий факультет:', aud.faculty);

  if (!newName || !newSeats || !newFaculty) {
    alert('Некоректні дані');
    return;
  }

  auditories[index] = {
    name: newName,
    seats: newSeats,
    faculty: newFaculty
  };

  saveToLocalStorage();
  displayAuditories();
}



saveToLocalStorage();
displayAuditories();