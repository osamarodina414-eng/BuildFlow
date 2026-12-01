let stock = { cement: 120, steel: 85 };
let records = [
  { task: "Excavation and Foundation", progress: 100, cement: stock.cement, steel: stock.steel }
];

const form = document.getElementById("siteForm");
const tbody = document.getElementById("logsTableBody");
const searchInput = document.getElementById("searchInput");

function renderTable(filterText = "") {
  tbody.innerHTML = "";
  records
    .filter(r => r.task.toLowerCase().includes(filterText.toLowerCase()))
    .forEach(r => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${r.task}</td>
        <td>${r.progress}%</td>
        <td>${r.cement}</td>
        <td>${r.steel}</td>
      `;
      tbody.appendChild(tr);
    });

  document.getElementById("progressVal").textContent = `${records[records.length - 1].progress}%`;
  document.getElementById("alertVal").textContent =
    (stock.cement < 20 || stock.steel < 15) ? "1 Low Item" : "Stock Normal";
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const task = document.getElementById("taskName").value.trim();
  const progress = Number(document.getElementById("taskProgress").value);
  const material = document.getElementById("materialUsed").value;
  const qty = Number(document.getElementById("qtyUsed").value);

  if (stock[material] - qty < 0) {
    alert("Requested quantity exceeds available stock.");
    return;
  }

  stock[material] -= qty;
  records.push({
    task,
    progress,
    cement: stock.cement,
    steel: stock.steel
  });

  renderTable(searchInput.value);
  form.reset();
});

searchInput.addEventListener("input", (e) => renderTable(e.target.value));

renderTable();
