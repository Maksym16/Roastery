import { cn } from "@/lib/utils";
import Link from "next/link";
import { forwardRef } from "react";

type Variant = "primary" | "outline" | "light" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "group relative isolate inline-flex select-none items-center justify-center gap-2 overflow-hidden rounded-full font-medium " +
  "transition-[transform,color,border-color] duration-300 ease-out-expo active:scale-[0.97] " +
  "disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, { root: string; sweep: string }> = {
  primary: { root: "bg-espresso text-cream hover:text-espresso", sweep: "bg-caramel" },
  outline: { root: "border border-espresso/80 text-espresso hover:text-cream", sweep: "bg-espresso" },
  light: { root: "bg-cream text-espresso", sweep: "bg-caramel" },
  ghost: { root: "text-espresso hover:bg-espresso/5", sweep: "hidden" },
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-sm",
  lg: "h-14 px-8 text-base",
};

export const buttonClasses = (variant: Variant = "primary", size: Size = "md", className?: string) =>
  cn(base, variants[variant].root, sizes[size], className);

/** The fill that sweeps up from the bottom on hover. */
const Sweep = ({ variant }: { variant: Variant }) => (
  <span
    aria-hidden
    className={cn(
      "absolute inset-0 -z-10 translate-y-[101%] rounded-[inherit] transition-transform duration-500 ease-out-expo group-hover:translate-y-0",
      variants[variant].sweep
    )}
  />
);

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, children, variant = "primary", size = "md", type = "button", ...props }, ref) => (
    <button ref={ref} type={type} className={buttonClasses(variant, size, className)} {...props}>
      <Sweep variant={variant} />
      {children}
    </button>
  )
);
Button.displayName = "Button";

type ButtonLinkProps = React.ComponentProps<typeof Link> & { variant?: Variant; size?: Size };

export function ButtonLink({ className, children, variant = "primary", size = "md", ...props }: ButtonLinkProps) {
  return (
    <Link className={buttonClasses(variant, size, className)} {...props}>
      <Sweep variant={variant} />
      {children}
    </Link>
  );
}

export default Button;
