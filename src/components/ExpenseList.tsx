import ExpenseListItem from "@/components/ExpenseListItem";

import { type Expense } from "@/types";

type ExpenseListProps = {
  expenses: Expense[];
  onDelete: (id: number) => void;
};

export default function ExpenseList({ expenses, onDelete }: ExpenseListProps) {
  if (expenses.length === 0) {
    return (
      <p className="text-gray-500 text-sm text-center">No expense found</p>
    );
  }

  const total = expenses
    .reduce((acc, expense) => acc + expense.amount, 0)
    .toFixed(2);

  return (
    <table className="w-full">
      <thead className="text-left">
        <tr>
          <th className="p-2">Description</th>
          <th className="p-2">Amount</th>
          <th className="p-2">Category</th>
          <th className="p-2"></th>
        </tr>
      </thead>
      <tbody>
        {expenses.map((expense) => (
          <ExpenseListItem
            key={expense.id}
            expense={expense}
            onDelete={onDelete}
          />
        ))}
      </tbody>
      <tfoot>
        <tr>
          <td className="p-2">Total</td>
          <td className="p-2">${total}</td>
          <td className="p-2"></td>
          <td className="p-2"></td>
        </tr>
      </tfoot>
    </table>
  );
}
