// src/components/ui/FloatingLabelInput.tsx
import React from "react";

interface FloatingLabelInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export default function FloatingLabelInput({
  label,
  name,
  value,
  onChange,
  type = "text",
  required,
  className = "",
  ...props
}: FloatingLabelInputProps) {
  return (
    <div className="relative mt-2">
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        value={value}
        onChange={onChange}
        placeholder=" " // important: single space
        className={
          "peer block w-full rounded-md border border-gray-300 bg-transparent px-3 pt-6 pb-2 text-sm text-foreground " +
          "focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-150 " +
          className
        }
        {...props}
      />

      <label
        htmlFor={name}
        className={
          // Default (floated) state is top-0 small text.
          // When placeholder is shown (input empty), label moves down and grows.
          "absolute left-3 px-1 bg-white transition-all duration-150 ease-in-out " +
          // default floated state
          "top-0 text-xs text-gray-600 " +
          // when empty -> move inside field
          "peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-500 peer-placeholder-shown:py-0.5 " +
          // when focused -> ensure floated appearance & highlight
          "peer-focus:top-0 peer-focus:text-xs peer-focus:text-primary peer-focus:bg-white peer-focus:px-1"
        }
      >
        {label}
      </label>
    </div>
  );
}
