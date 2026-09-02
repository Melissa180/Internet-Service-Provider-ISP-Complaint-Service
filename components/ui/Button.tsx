import { ButtonHTMLAttributes } from "react";
import { buttonClasses, ButtonShape, ButtonSize, ButtonVariant, iconBoxClasses, iconButtonClasses } from "./buttonStyles";
import ArrowIcon from "./ArrowIcon";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  shape?: ButtonShape;
  fullWidth?: boolean;
  icon?: boolean;
}

export default function Button({
  variant = "primary",
  size = "md",
  shape,
  fullWidth,
  icon,
  className,
  children,
  ...props
}: ButtonProps) {
  const showIcon = icon ?? variant === "primary";

  if (showIcon) {
    return (
      <button className={iconButtonClasses({ size, fullWidth, className })} {...props}>
        {children}
        <span className={iconBoxClasses(size)}>
          <ArrowIcon />
        </span>
      </button>
    );
  }

  return <button className={buttonClasses({ variant, size, shape, fullWidth, className })} {...props} />;
}
