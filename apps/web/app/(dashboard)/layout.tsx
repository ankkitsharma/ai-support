import { ReactNode } from "react";
import { AuthGuard } from "@/modules/auth/ui/components/auth-guard";

export default function Layout({ children }: { children: ReactNode }) {
  return <AuthGuard>{children}</AuthGuard>;
}
