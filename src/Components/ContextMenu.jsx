import React from "react";

export default function ContextMenu({
  menuPosition,
  setMenuPosition,
  setExpenses,
  setExpense,
  expenses,
  setEditingRowId
}) {
  if (!menuPosition || !menuPosition.id) {
    return null;
  }
  return (
    <div
      className="context-menu"
      style={{ left: menuPosition.left, top: menuPosition.top }}
    >
      <div
        onClick={() => {
          const foundExpense = expenses.find(
            (expense) => expense.id === menuPosition.id,
          );
          setExpense({
            title: foundExpense.title,
            category: foundExpense.category,
            amount: foundExpense.amount,
          });
          setEditingRowId(menuPosition.id)
          setMenuPosition({});
        }}
      >
        Edit
      </div>
      <div
        onClick={() => {
          setExpenses((prev) =>
            prev.filter((expense) => expense.id !== menuPosition.id),
          );
          setMenuPosition({});
        }}
      >
        Delete
      </div>
    </div>
  );
}
