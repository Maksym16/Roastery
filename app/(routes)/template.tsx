import PageTransition from "@/components/motion/PageTransition";

// template.tsx re-mounts on every navigation, so each route fades/slides in.
export default function Template({ children }: { children: React.ReactNode }) {
  return <PageTransition>{children}</PageTransition>;
}
