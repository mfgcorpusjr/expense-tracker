import Button from "@/components/ui/Button";

import { type Expense } from "@/types";

type ExpenseListItemProps = {
  expense: Expense;
  onDelete: (id: number) => void;
};

export default function ExpenseListItem({
  expense,
  onDelete,
}: ExpenseListItemProps) {
  return (
    <tr className="odd:bg-gray-50 even:bg-gray-100">
      <td className="p-2">{expense.description}</td>
      <td className="p-2">${expense.amount.toFixed(2)}</td>
      <td className="p-2">{expense.category}</td>
      <td className="p-2">
        <Button
          className="bg-red-500 hover:bg-red-600 transition-colors duration-300"
          onClick={() => onDelete(expense.id)}
        >
          Delete
        </Button>
      </td>
    </tr>
  );
}
