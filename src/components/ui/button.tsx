import { cva, type VariantProps } from "class-variance-authority";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { ButtonHTMLAttributes } from "react";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-full border border-transparent font-medium transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50 min-h-11 px-5",
  {
    variants: {
      variant: {
        primary: "bg-ink text-paper hover:bg-ink/90",
        pencil: "bg-pencil text-paper hover:bg-pencil/90",
        ghost: "border-line bg-card text-ink hover:bg-pencil-soft",
        quiet: "bg-transparent text-muted hover:text-ink",
      },
    },
    defaultVariants: { variant: "primary" },
  },
);

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof buttonVariants>;

export function Button({ className, variant, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={cn(buttonVariants({ variant }), className)} {...props} />;
}
