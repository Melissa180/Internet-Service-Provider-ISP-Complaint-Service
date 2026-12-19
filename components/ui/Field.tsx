"use client";

import { InputHTMLAttributes, TextareaHTMLAttributes, useId } from "react";

const fieldClasses =
  "w-full p-3 rounded bg-neutral-950 text-white border border-neutral-700 focus:outline-none focus:ring-2 focus:ring-orange-500";

type InputFieldProps = {
  label: string;
  multiline?: false;
} & InputHTMLAttributes<HTMLInputElement>;

type TextareaFieldProps = {
  label: string;
  multiline: true;
} & TextareaHTMLAttributes<HTMLTextAreaElement>;

export default function Field({ label, multiline, className, ...props }: InputFieldProps | TextareaFieldProps) {
  const id = useId();
  const classes = `${fieldClasses} ${className ?? ""}`;

  return (
    <label htmlFor={id} className="flex flex-col gap-1 text-sm text-gray-300 text-left">
      {label}
      {multiline ? (
        <textarea id={id} className={classes} {...(props as TextareaHTMLAttributes<HTMLTextAreaElement>)} />
      ) : (
        <input id={id} className={classes} {...(props as InputHTMLAttributes<HTMLInputElement>)} />
      )}
    </label>
  );
}
