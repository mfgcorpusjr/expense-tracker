import { twMerge } from "tailwind-merge";

import { type ComponentProps } from "react";

export default function Button({ ...rest }: ComponentProps<"button">) {
  return (
    <button
      {...rest}
      className={twMerge(
        "w-full bg-black px-2 py-1 rounded text-white cursor-pointer",
        rest.className
      )}
    />
  );
}
