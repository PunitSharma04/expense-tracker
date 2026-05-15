import ContextMenu from "./Components/ContextMenu";
import ExpenseForm from "./Components/ExpenseForm";
import ExpenseTable from "./Components/ExpenseTable";
import "./App.css";
import { useState } from "react";
import expenseData from "./expenseData";
import { useLocalStorage } from "./Hooks/useLocalStorage";

function App() {
  const [expenses, setExpenses] = useLocalStorage('expenses',expenseData);
  const [expense, setExpense] = useLocalStorage('expense',{
    title: "",
    category: "",
    amount: "",
  });
  const [editingRowId , setEditingRowId] = useLocalStorage('editingRowId','');
  return (
    <main>
      <h1>Track Your Expense</h1>
      <div className="expense-tracker">
        <ExpenseForm
          setExpenses={setExpenses}
          expense={expense}
          setExpense={setExpense}
          editingRowId={editingRowId}
          setEditingRowId={setEditingRowId}
        />
        <ExpenseTable
          expenses={expenses}
          setExpenses={setExpenses}
          setExpense={setExpense}
          setEditingRowId={setEditingRowId}
        />
      </div>
    </main>
  );
}

export default App;
