import { getClients,getInvoices,getStats,getQuote } from "./utils.js";
const totalClientsEl = document.getElementById("total-clients");
const totalInvoicesEl = document.getElementById("total-invoices");
const totalRevenueEl = document.getElementById("total-revenue");
const paidInvoicesEl = document.getElementById("paid-invoices");
const unpaidInvoicesEl = document.getElementById("unpaid-invoices");
const quoteText = document.getElementById("quote-text");
const quoteAuthor = document.getElementById("quote-author");
function renderDashboard(){
const clients = getClients();
const invoices = getInvoices();
totalClientsEl.textContent = clients.length;
  totalInvoicesEl.textContent = invoices.length;
  const {total,paid,unpaid} = getStats(invoices);
  totalRevenueEl.textContent = total;
  paidInvoicesEl.textContent = paid;
  unpaidInvoicesEl.textContent = unpaid;
  renderQuote();
}
async function renderQuote(){
  const quotes = await getQuote();
    if (!quotes.length) return;
  const randomQuote = Math.floor(Math.random() * quotes.length);
  console.log(randomQuote)
  const quote = quotes[randomQuote]
  quoteText.textContent = quote.quote;
  quoteAuthor.textContent = quote.author || "Unknown";
}

renderDashboard();