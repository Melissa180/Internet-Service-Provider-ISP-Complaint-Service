import { ButtonHTMLAttributes } from "react";
import { buttonClasses, ButtonShape, ButtonSize, ButtonVariant } from "./buttonStyles";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  shape?: ButtonShape;
  fullWidth?: boolean;
}

export default function Button({ variant, size, shape, fullWidth, className, ...props }: ButtonProps) {
  return <button className={buttonClasses({ variant, size, shape, fullWidth, className })} {...props} />;
}
