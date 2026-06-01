export function saveClients(clients){
  localStorage.setItem("clients", JSON.stringify(clients))
}
export function getClients(){
  return JSON.parse(localStorage.getItem("clients")) || [];
}

export function saveInvoices(invoices) {
  localStorage.setItem("invoices", JSON.stringify(invoices));
}
export function getInvoices() {
  return JSON.parse(localStorage.getItem("invoices")) || [];
}
export function getStats(invoices){
const total = invoices.reduce((sum,invoice)=>{
  return sum + invoice.amount;
},0 );
const paid = invoices.filter((s)=> s.status === "paid").length;
const unpaid = invoices.filter((s)=> s.status === "unpaid").length;
return{
  total,
  paid,
  unpaid
}
}
export async function getQuote() {
  try{
    const response = await fetch("https://dummyjson.com/quotes");
    if(!response.ok){
      throw new Error("Failed to fetch data")
    }
    const data = await response.json();
     return data.quotes;
  }catch(error){
   console.log(error);
  }
}