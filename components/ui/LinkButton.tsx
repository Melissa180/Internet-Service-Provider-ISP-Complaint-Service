import Link from "next/link";
import { AnchorHTMLAttributes } from "react";
import { buttonClasses, ButtonShape, ButtonSize, ButtonVariant, iconBoxClasses, iconButtonClasses } from "./buttonStyles";
import ArrowIcon from "./ArrowIcon";

interface LinkButtonProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  shape?: ButtonShape;
  fullWidth?: boolean;
  icon?: boolean;
}

export default function LinkButton({
  href,
  variant = "primary",
  size = "md",
  shape,
  fullWidth,
  icon,
  className,
  children,
  ...props
}: LinkButtonProps) {
  const showIcon = icon ?? variant === "primary";

  if (showIcon) {
    return (
      <Link href={href} className={iconButtonClasses({ size, fullWidth, className })} {...props}>
        {children}
        <span className={iconBoxClasses(size)}>
          <ArrowIcon />
        </span>
      </Link>
    );
  }

  return (
    <Link href={href} className={buttonClasses({ variant, size, shape, fullWidth, className })} {...props}>
      {children}
    </Link>
  );
}
