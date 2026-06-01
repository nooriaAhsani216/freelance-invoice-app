import { saveClients, getClients } from "./utils.js";
import { fetchClients } from "./data.js";

const clientsList = document.querySelector(".clients-list");
const form = document.getElementById("client-form");
const nameEl = document.getElementById("name");
const emailEl = document.getElementById("email");
const companyEl = document.getElementById("company");
const notesEl = document.getElementById("notes");

export async function initClients() {
  let clients = getClients();

  if (clients.length === 0) {
    clients = await fetchClients();
    saveClients(clients);
  }

  clients.sort((a, b) => a.name.localeCompare(b.name));

  saveClients(clients);
  renderClients(clients);
}

initClients();
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = nameEl.value.trim();
  const email = emailEl.value.trim();
  const company = companyEl.value.trim();
  const notes = notesEl.value.trim();

  let clients = getClients();
  console.log(clients);
    const newClient = {
     id: crypto.randomUUID(),
      name,
      email,
      company,
      notes,
    };

  clients.push(newClient);
  saveClients(clients);
  renderClients(clients);
  form.reset();
});
export function renderClients(clients) {
  clientsList.innerHTML = "";

  clients.forEach(client => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${client.name}</td>
      <td>${client.email}</td>
      <td>${client.company}</td>
      <td>
        <button data-id="${client.id}" class="edit-btn">Edit</button>
        <button data-id="${client.id}" class="delete-btn">Delete</button>
      </td>
    `;
    clientsList.appendChild(row);
  });
}

function deleteClient(id) {
  let clients = getClients();
  clients = clients.filter(c => c.id !== id);
  saveClients(clients);
  renderClients(clients);
}

clientsList.addEventListener("click", (e) => {
  const id = e.target.dataset.id;
  if (e.target.classList.contains("delete-btn")) {
    deleteClient(id);
  }

  if (e.target.classList.contains("edit-btn")) {
    editClients(id);
  }
});