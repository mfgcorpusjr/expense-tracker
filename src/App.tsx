import { useState } from "react";

import ExpenseForm from "@/components/ExpenseForm";
import ExpenseFilter from "@/components/ExpenseFilter";
import ExpenseList from "@/components/ExpenseList";

import { type Expense } from "./types";

export default function App() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [category, setCategory] = useState("");

  const handleAddExpense = (expense: Expense) => {
    setExpenses((expenses) => [...expenses, expense]);
  };

  const handleDelete = (id: number) => {
    setExpenses((expenses) => expenses.filter((expense) => expense.id !== id));
  };

  const filteredExpenses = expenses.filter((expense) =>
    category ? expense.category === category : expense
  );

  return (
    <main className="max-w-2xl mx-auto p-8 bg-white shadow rounded space-y-8">
      <ExpenseForm onAddExpense={handleAddExpense} />

      <ExpenseFilter onSelect={(category) => setCategory(category)} />

      <ExpenseList expenses={filteredExpenses} onDelete={handleDelete} />
    </main>
  );
}
