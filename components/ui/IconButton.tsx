import { cn } from "@/lib/utils";
import React, { MouseEventHandler } from "react";

interface IconButtonProps {
  onClick?: MouseEventHandler<HTMLButtonElement>;
  className?: string;
  icon: React.ReactElement;
  label: string;
}

const IconButton: React.FC<IconButtonProps> = ({ onClick, className, icon, label }) => (
  <button
    type="button"
    aria-label={label}
    onClick={onClick}
    className={cn(
      "flex h-10 w-10 items-center justify-center rounded-full bg-cream text-espresso shadow-soft transition duration-300 ease-out-expo hover:scale-110 hover:bg-white active:scale-95",
      className
    )}
  >
    {icon}
  </button>
);

export default IconButton;
