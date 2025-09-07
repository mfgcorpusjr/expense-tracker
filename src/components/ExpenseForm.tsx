import { useForm, type FieldValues } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Button from "@/components/ui/Button";

import { categories } from "@/constants/data";

const schema = z.object({
  description: z
    .string()
    .min(3, { error: "Description field must be at least 3 characters" }),
  amount: z.number({ error: "Amount field is required" }).min(0.01),
  category: z.enum(categories, { error: "Category field is required" }),
});

type FormData = z.infer<typeof schema>;

import { type Expense } from "@/types";

type ExpenseFormProps = {
  onAddExpense: (expense: Expense) => void;
};

export default function ExpenseForm({ onAddExpense }: ExpenseFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const handleAddExpense = ({ description, amount, category }: FieldValues) => {
    onAddExpense({
      id: Date.now(),
      description,
      amount,
      category,
    });
    reset();
  };

  return (
    <form onSubmit={handleSubmit(handleAddExpense)} className="space-y-4">
      <Input
        {...register("description")}
        error={errors.description?.message}
        id="description"
        label="Description"
        type="text"
      />

      <Input
        {...register("amount", { valueAsNumber: true })}
        error={errors.amount?.message}
        id="amount"
        label="Amount"
        type="number"
      />

      <Select
        {...register("category")}
        error={errors.category?.message}
        id="category"
        label="Category"
      >
        <option value=""></option>
        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </Select>

      <Button>Add Expense</Button>
    </form>
  );
}
