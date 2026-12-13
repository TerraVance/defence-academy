import { redirect } from "next/navigation";
import { AdminFrame } from "@/components/admin-frame";
import { getSession } from "@/lib/auth";

export default async function ConsoleLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  if (!session) redirect("/admin/login");
  return <AdminFrame>{children}</AdminFrame>;
}
