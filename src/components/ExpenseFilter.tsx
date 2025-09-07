import Select from "@/components/ui/Select";

import { categories } from "@/constants/data";

type ExpenseFilterProps = {
  onSelect: (category: string) => void;
};

export default function ExpenseFilter({ onSelect }: ExpenseFilterProps) {
  return (
    <Select onChange={(e) => onSelect(e.target.value)}>
      <option value="">All categories</option>
      {categories.map((category) => (
        <option key={category} value={category}>
          {category}
        </option>
      ))}
    </Select>
  );
}
