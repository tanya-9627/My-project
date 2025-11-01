const form = document.getElementById('trackerit');
const table = document.getElementById('table-container');
const summaryContainer = document.getElementById('summey-container');
const resetbtn= document.getElementById('resetbtn');

let entries = [];

form.addEventListener('submit', function(e) {
  e.preventDefault(); // page reload na ho

  // Grab input values
  const date = document.getElementById('Date').value;
  const study = parseInt(document.getElementById('study').value) || 0;
  const work = parseInt(document.getElementById('work').value) || 0;
  const leisure = parseInt(document.getElementById('leisuretime').value) || 0;

  // Push to entries
  entries.push({date, study, work, leisure});

  // Update table & summary
  updateTable();
  updateSummary();

  // Reset form
  form.reset();
});
resetbtn.addEventListener('click', function() {
  // Confirm before clearing
  if (confirm('Are you sure you want to reset all data?')) {
    entries = []; // saari entries hata do
    updateTable(); // table clear
    updateSummary(); // summary reset
    summaryContainer.innerText = 'Total Study: 0 | Total Work: 0 | Total Leisure: 0';
  }
});

function updateTable() {
  // Clear old table rows except header
  table.innerHTML = `
    <tr>
      <th>Date</th>
      <th>Study</th>
      <th>Work</th>
      <th>Leisure</th>
    </tr>
  `;

  entries.forEach(entry => {
    const row = table.insertRow();
    row.insertCell(0).innerText = entry.date;
    row.insertCell(1).innerText = entry.study;
    row.insertCell(2).innerText = entry.work;
    row.insertCell(3).innerText = entry.leisure;
  });
}

function updateSummary() {
  let totalStudy = 0, totalWork = 0, totalLeisure = 0;

  entries.forEach(entry => {
    totalStudy += entry.study;
    totalWork += entry.work;
    totalLeisure += entry.leisure;
  });

  summaryContainer.innerText = `Total Study: ${totalStudy} | Total Work: ${totalWork} | Total Leisure: ${totalLeisure}`;
}