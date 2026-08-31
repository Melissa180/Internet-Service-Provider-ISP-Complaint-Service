import Link from "next/link";
import { AnchorHTMLAttributes } from "react";
import { buttonClasses, ButtonShape, ButtonSize, ButtonVariant } from "./buttonStyles";

interface LinkButtonProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  shape?: ButtonShape;
  fullWidth?: boolean;
}

export default function LinkButton({
  href,
  variant,
  size,
  shape,
  fullWidth,
  className,
  children,
  ...props
}: LinkButtonProps) {
  return (
    <Link href={href} className={buttonClasses({ variant, size, shape, fullWidth, className })} {...props}>
      {children}
    </Link>
  );
}
