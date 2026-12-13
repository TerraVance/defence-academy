import { signOut } from "@/lib/actions/admin-auth";

const links = [
  ["/admin/enquiries", "Enquiries"],
  ["/admin/courses", "Courses"],
  ["/admin/academy", "Academy"],
] as const;

export function AdminFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-full min-[720px]:grid min-[720px]:grid-cols-[200px_1fr]">
      <nav className="flex flex-wrap gap-4 border-b border-line bg-surface px-4 py-4 min-[720px]:flex-col min-[720px]:border-r min-[720px]:border-b-0 min-[720px]:px-4 min-[720px]:py-6">
        {links.map(([href, label]) => (
          <a key={href} href={href} className="font-semibold text-navy no-underline">
            {label}
          </a>
        ))}
        <form action={signOut}>
          <button type="submit" className="btn-link">
            Sign out
          </button>
        </form>
      </nav>
      <div className="px-4 py-6 min-[720px]:px-8">{children}</div>
    </div>
  );
}
