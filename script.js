// script.js

let medicines = [];
let sales = [];
let patients = [];

function showPage(pageId){

  let pages = document.querySelectorAll(".page");

  pages.forEach(page=>{
    page.classList.remove("active");
  });

  document.getElementById(pageId).classList.add("active");
}

function addMedicine(){

  let name = document.getElementById("medName").value;
  let price = document.getElementById("medPrice").value;
  let qty = document.getElementById("medQty").value;
  let expiry = document.getElementById("medExpiry").value;

  if(name === "" || price === "" || qty === ""){
    alert("Fill all fields");
    return;
  }

  let medicine = {
    name,
    price,
    qty,
    expiry
  };

  medicines.push(medicine);

  renderMedicines();
  updateDashboard();

  document.getElementById("medName").value = "";
  document.getElementById("medPrice").value = "";
  document.getElementById("medQty").value = "";
  document.getElementById("medExpiry").value = "";
}

function renderMedicines(){

  let table = document.getElementById("medicineTable");

  table.innerHTML = "";

  medicines.forEach((med,index)=>{

    table.innerHTML += `
      <tr>
        <td>${med.name}</td>
        <td>$${med.price}</td>
        <td>${med.qty}</td>
        <td>${med.expiry}</td>

        <td>
          <button class="delete-btn" onclick="deleteMedicine(${index})">
            Delete
          </button>
        </td>
      </tr>
    `;
  });
}

function deleteMedicine(index){

  medicines.splice(index,1);

  renderMedicines();
  updateDashboard();
}

function addSale(){

  let medicineName = document.getElementById("saleMedicine").value;
  let quantity = document.getElementById("saleQty").value;

  let medicine = medicines.find(m=>m.name === medicineName);

  if(!medicine){
    alert("Medicine not found");
    return;
  }

  if(quantity > medicine.qty){
    alert("Not enough stock");
    return;
  }

  let total = quantity * medicine.price;

  medicine.qty -= quantity;

  sales.push({
    medicine:medicineName,
    quantity,
    total
  });

  renderSales();
  renderMedicines();
  updateDashboard();
}

function renderSales(){

  let table = document.getElementById("salesTable");

  table.innerHTML = "";

  let grandTotal = 0;

  sales.forEach(sale=>{

    grandTotal += sale.total;

    table.innerHTML += `
      <tr>
        <td>${sale.medicine}</td>
        <td>${sale.quantity}</td>
        <td>$${sale.total}</td>
      </tr>
    `;
  });

  document.getElementById("grandTotal").innerText = grandTotal;
}

function addPatient(){

  let name = document.getElementById("patientName").value;
  let phone = document.getElementById("patientPhone").value;

  if(name === "" || phone === ""){
    alert("Fill all fields");
    return;
  }

  patients.push({
    name,
    phone
  });

  renderPatients();
  updateDashboard();

  document.getElementById("patientName").value = "";
  document.getElementById("patientPhone").value = "";
}

function renderPatients(){

  let table = document.getElementById("patientTable");

  table.innerHTML = "";

  patients.forEach(patient=>{

    table.innerHTML += `
      <tr>
        <td>${patient.name}</td>
        <td>${patient.phone}</td>
      </tr>
    `;
  });
}

function updateDashboard(){

  document.getElementById("medicineCount").innerText = medicines.length;

  document.getElementById("patientCount").innerText = patients.length;

  let lowStock = medicines.filter(m=>m.qty < 10);

  document.getElementById("lowStock").innerText = lowStock.length;
}

const ctx = document.getElementById("salesChart");

new Chart(ctx, {
  type: 'bar',

  data: {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],

    datasets: [{
      label: 'Sales',

      data: [1200, 1900, 3000, 2500, 4200]
    }]
  }
});