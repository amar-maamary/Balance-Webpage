//IMPORTING VALUES/BUTTONS/P FROM HTML
const budgetInput = document.getElementById("budget-value");
const calculateBtn = document.getElementById("calculate-btn");

const budget = document.getElementById("budget-calc");//
const balance = document.getElementById("balance-calc");//

const expenseInput = document.getElementById("expense-value");
const expenseBtn = document.getElementById("expense-btn");

const expense = document.getElementById("expense-calc");//

const balanceStyle = document.getElementById("balance-style");

//CREATING VARIABLES TO CSLCULATE THE BALANCE AND EXPENSES
let exp = localStorage.getItem("savedExpense") || 0;
let bal = localStorage.getItem("savedBalance") || 0;

//CALCULATE BUTTON 
calculateBtn.addEventListener("click", calculateBudget);
function calculateBudget(){
    //TO AVOID GETTING AN EMPTY VALUE OF THE BUDGET ON THE SCREEN 
    if (budgetInput.value == ""){
        budget.textContent = "0";
    //REPLACING THE VALUE OF BUDGET (NOT UPDATING IT)
    } else{
        budget.textContent = budgetInput.value;
        exp = expense.textContent;
        bal = budget.textContent - exp;
        balance.textContent = bal;
    }
    //CHEKING THE VALUE OF THE BALANCE TO STYLE IT
    checkingBal()
    localStorage.setItem("savedBalance", bal)
}

//ADDING EXPENSES
expenseBtn.addEventListener("click", addExpense);
function addExpense(){
   let expenseValue = parseInt(expenseInput.value);
    exp = exp + "+" + expenseValue ; //ADING THE VALUE TO THE LAST ONE AS A STRING
    localStorage.setItem("savedExpense", eval(exp));
    expense.textContent = localStorage.getItem("savedExpense");   //DISPLAYING THE VALUE AFTER EVALUATING IT
    bal = budget.textContent - expense.textContent; 
    balance.textContent = bal;
    checkingBal()
    localStorage.setItem("savedBalance", bal)
}

//STYLING THE BALANCE
function checkingBal(){
    if (bal<0){
        balanceStyle.style.color = "rgb(218, 85, 85)";
    }
    else{
        balanceStyle.style.color = "black";
    }
}

budgetInput.addEventListener("change", (event)=>{
    localStorage.setItem("savedBudget", event.target.value);
})
budget.innerText = localStorage.getItem("savedBudget");

expenseInput.addEventListener("change", (event)=>{
    localStorage.setItem("savedExpense", event.target.value);
})
expense.innerText = localStorage.getItem("savedExpense");

localStorage.setItem("savedBalance", bal)
balance.innerText = localStorage.getItem("savedBalance");
checkingBal()
