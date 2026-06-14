import { PetalBackground } from "@/components/home/PetalBackground";
import { Navbar } from "./Navbar";

interface AppShellProps {
  children: React.ReactNode;
  showPetals?: boolean;
  className?: string;
}

export function AppShell({
  children,
  showPetals = true,
  className = "",
}: AppShellProps) {
  return (
    <div className={`relative min-h-screen bg-background ${className}`}>
      {showPetals && <PetalBackground />}
      <div className="relative z-10 pb-28">{children}</div>
      <Navbar />
    </div>
  );
}
