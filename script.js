const form = document.getElementById("transaction-form");
const list = document.getElementById("transaction-list");
const balanceEl = document.getElementById("balance");
const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");
const ctx = document.getElementById("expenseChart").getContext("2d");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

// Chart setup
let chart = new Chart(ctx, {
  type: 'pie',
  data: {
    labels: [],
    datasets: [{
      label: 'Expenses',
      data: [],
      backgroundColor: ['#ff6384','#36a2eb','#ffcd56','#4bc0c0','#9966ff']
    }]
  },
});

// Add Transaction
form.addEventListener("submit", e => {
  e.preventDefault();

  const description = document.getElementById("description").value;
  const amount = +document.getElementById("amount").value;
  const category = document.getElementById("category").value;

  const transaction = {
    id: Date.now(),
    description,
    amount,
    category
  };

  transactions.push(transaction);
  localStorage.setItem("transactions", JSON.stringify(transactions));
  form.reset();
  render();
});

// Delete Transaction
function deleteTransaction(id) {
  transactions = transactions.filter(t => t.id !== id);
  localStorage.setItem("transactions", JSON.stringify(transactions));
  render();
}

// Render Transactions
function render() {
  list.innerHTML = "";
  let income = 0, expense = 0;
  let categoryTotals = {};

  transactions.forEach(t => {
    const li = document.createElement("li");
    li.classList.add(t.amount > 0 ? "income" : "expense");
    li.innerHTML = `
      ${t.description} (${t.category}) 
      <span>${t.amount > 0 ? "+" : ""}₹${t.amount}</span>
      <button onclick="deleteTransaction(${t.id})">x</button>
    `;
    list.appendChild(li);

    if (t.amount > 0) {
      income += t.amount;
    } else {
      expense += t.amount;
      categoryTotals[t.category] = (categoryTotals[t.category] || 0) + Math.abs(t.amount);
    }
  });

  balanceEl.textContent = `₹${income + expense}`;
  incomeEl.textContent = `₹${income}`;
  expenseEl.textContent = `₹${Math.abs(expense)}`;

  // Update Chart
  chart.data.labels = Object.keys(categoryTotals);
  chart.data.datasets[0].data = Object.values(categoryTotals);
  chart.update();
}

// Initial render
render();
