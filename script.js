// ===============================
// 🧠 LOCAL STORAGE HELPERS
// ===============================

function saveHistory(text) {
  let history = JSON.parse(localStorage.getItem("history")) || [];
  history.unshift(text);
  history = history.slice(0, 5); // keep last 5
  localStorage.setItem("history", JSON.stringify(history));
}

function getHistory() {
  return JSON.parse(localStorage.getItem("history")) || [];
}

// ===============================
// 🧑‍⚕️ PATIENT MANAGEMENT
// ===============================

function addPatient() {
  const name = document.getElementById("patientName").value;

  if (!name) return alert("Enter patient name");

  let patients = JSON.parse(localStorage.getItem("patients")) || [];
  patients.push(name);

  localStorage.setItem("patients", JSON.stringify(patients));
  loadPatients();
}

function loadPatients() {
  let list = document.getElementById("patientList");
  if (!list) return;

  let patients = JSON.parse(localStorage.getItem("patients")) || [];
  list.innerHTML = "";

  patients.forEach(p => {
    list.innerHTML += `<li>${p}</li>`;
  });
}

// ===============================
// 📂 REPORTS (UPLOAD MOCK)
// ===============================

function uploadReport() {
  const fileInput = document.getElementById("fileInput");
  const file = fileInput.files[0];

  if (!file) return alert("Select a file");

  let reports = JSON.parse(localStorage.getItem("reports")) || [];
  reports.push(file.name);

  localStorage.setItem("reports", JSON.stringify(reports));
  loadReports();
}

function loadReports() {
  let list = document.getElementById("reportList");
  if (!list) return;

  let reports = JSON.parse(localStorage.getItem("reports")) || [];
  list.innerHTML = "";

  reports.forEach(r => {
    list.innerHTML += `<li>${r}</li>`;
  });
}

// ===============================
// 📅 SCHEDULING
// ===============================

function bookAppointment() {
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;

  if (!date || !time) return alert("Select date & time");

  let schedule = JSON.parse(localStorage.getItem("schedule")) || [];
  schedule.push(`${date} - ${time}`);

  localStorage.setItem("schedule", JSON.stringify(schedule));

  alert("Appointment booked!");
}

// ===============================
// 🔄 AUTO LOAD DATA
// ===============================

window.onload = function () {
  loadPatients();
  loadReports();
};