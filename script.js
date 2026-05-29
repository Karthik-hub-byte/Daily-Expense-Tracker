let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

displayExpenses();

function addExpense(){

    let title = document.getElementById("title").value;
    let amount = document.getElementById("amount").value;
    let category = document.getElementById("category").value;

    if(title === "" || amount === ""){
        alert("Please fill all fields");
        return;
    }

    let expense = {
        title: title,
        amount: Number(amount),
        category: category
    };

    expenses.push(expense);

    localStorage.setItem("expenses", JSON.stringify(expenses));

    displayExpenses();

    document.getElementById("title").value = "";
    document.getElementById("amount").value = "";
}

function displayExpenses(){

    let list = document.getElementById("expense-list");
    list.innerHTML = "";

    let total = 0;

    expenses.forEach((expense, index) => {

        total += expense.amount;

        let li = document.createElement("li");

        li.innerHTML = `
            ${expense.title} - ₹${expense.amount} (${expense.category})

            <button onclick="deleteExpense(${index})">
                Delete
            </button>
        `;

        list.appendChild(li);
    });

    document.getElementById("total").innerText = total;
}

function deleteExpense(index){

    expenses.splice(index, 1);

    localStorage.setItem("expenses", JSON.stringify(expenses));

    displayExpenses();
}