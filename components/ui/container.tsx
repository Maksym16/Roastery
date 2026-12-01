import { cn } from "@/lib/utils";

export default function Container({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("container-site", className)}>{children}</div>;
}
