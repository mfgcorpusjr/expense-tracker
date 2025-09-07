import { type ComponentProps } from "react";

type SelectProps = {
  label?: string;
  error?: string;
} & ComponentProps<"input">;

export default function Input({ label, error, ...rest }: SelectProps) {
  return (
    <div>
      {label && (
        <label htmlFor={rest.id} className="mb-1 text-sm text-gray-500">
          {label}
        </label>
      )}

      <input
        {...rest}
        className="w-full outline-none rounded border border-gray-300 p-2"
      />
      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  );
}
