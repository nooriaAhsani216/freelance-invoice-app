import { saveInvoices, getInvoices, getClients,getStats } from "./utils.js";
const form = document.getElementById("invoice-form");
const clientEl = document.getElementById("client");
const serviceTitleEl = document.getElementById("serviceTitle");
const descriptionEl = document.getElementById("description");
const amountEl = document.getElementById("amount");
const dateEl = document.getElementById("date");
const invoiceList = document.getElementById("invoice-list");
const totalRevenueEl = document.getElementById("total-revenue");
const paidCountEl = document.getElementById("paid-count");
const unpaidCountEl = document.getElementById("unpaid-count");

let clients = getClients();

let invoices = getInvoices();

// init
renderClients();
renderInvoices(invoices);
renderStats();
function renderClients() {
  clients.forEach((client) => {
    const option = document.createElement("option");

    option.value = client.id;
    option.textContent = client.name;
    clientEl.appendChild(option);
  });
}

// ---------- CREATE ----------
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const newInvoice = {
    id: Date.now(),
    clientId: clientEl.value,
    serviceTitle: serviceTitleEl.value,
    description: descriptionEl.value,
    amount: Number(amountEl.value),
    date: dateEl.value,
    status: "unpaid",
  };

  invoices.push(newInvoice);

  saveInvoices(invoices);

  renderInvoices(invoices);
  renderStats();

  form.reset();
});

function renderInvoices(invoices) {
  invoiceList.innerHTML = "";

  invoices.forEach((item) => {
    const client = clients.find((c) => c.id == item.clientId);

    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${client ? client.name : "Unknown"}</td>
      <td>${item.serviceTitle}</td>
      <td>${item.description}</td>
        <td>${item.amount}</td>
      <td>${item.date}</td>
    
    <td class="status" data-id="${item.id}">
  ${item.status}
</td>
     <td> <button data-id="${item.id}" class="delete-btn">Delete</button></td>
    `;

    invoiceList.appendChild(row);
  });
}

function toggleStatus(id) {
  invoices = invoices.map((item) => {
    if (item.id === id) {
      if (item.status === "paid") {
        item.status = "unpaid";
      } else {
        item.status = "paid";
      }
    }
    return item;
  });

  saveInvoices(invoices);
  renderInvoices(invoices);
  renderStats();
}
function deleteInvoice(id) {
  invoices = invoices.filter((item) => item.id !== id);
  console.log(invoices);
  saveInvoices(invoices);
  renderInvoices(invoices);
  renderStats();
}
invoiceList.addEventListener("click", function (e) {
  if (e.target.classList.contains("status")) {
    const id = Number(e.target.dataset.id);
    toggleStatus(id);
  }
  if (e.target.classList.contains("delete-btn")) {
    const id = Number(e.target.dataset.id);
    deleteInvoice(id);
  }
});
function renderStats() {
  const { total, paid, unpaid } = getStats(invoices);

  totalRevenueEl.textContent = total;
  paidCountEl.textContent = paid;
  unpaidCountEl.textContent = unpaid;
}
