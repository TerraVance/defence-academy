import { redirect } from "next/navigation";
import { setEnquiryStatus } from "@/lib/actions/admin-enquiries";
import { listEnquiries } from "@/lib/content";

const filters = [
  ["", "All"],
  ["new", "New"],
  ["contacted", "Contacted"],
  ["closed", "Closed"],
] as const;

function label(status: string) {
  if (status === "contacted") return "Contacted";
  if (status === "closed") return "Closed";
  return "New";
}

export default async function EnquiriesPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;
  const filter = status === "new" || status === "contacted" || status === "closed" ? status : undefined;
  const rows = await listEnquiries(filter);
  if (!rows) redirect("/admin/login");

  return (
    <main>
      <h1 className="text-[28px] font-bold">Enquiries</h1>
      <div className="mt-4 flex gap-4">
        {filters.map(([value, name]) => (
          <a key={name} href={value ? `/admin/enquiries?status=${value}` : "/admin/enquiries"} className="font-semibold text-blue no-underline">
            {name}
          </a>
        ))}
      </div>
      <div className="mt-6 grid gap-4">
        {rows.length === 0 ? <p className="text-soft">No enquiries.</p> : null}
        {rows.map((row) => (
          <article key={row.id} className="border-t border-line py-4">
            <p className="font-bold">{row.name}</p>
            <p>{row.phone}</p>
            <p>{row.email}</p>
            <p>{row.courseLabel}</p>
            {row.message ? <p className="mt-2 max-w-[65ch]">{row.message}</p> : null}
            <p className="mt-2 text-soft">
              {label(row.status)} ·{" "}
              {row.createdAt.toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" })}
            </p>
            <div className="mt-3 flex gap-3">
              {(["new", "contacted", "closed"] as const).map((next) => (
                <form key={next} action={setEnquiryStatus}>
                  <input type="hidden" name="id" value={row.id} />
                  <input type="hidden" name="status" value={next} />
                  <button type="submit" className="btn-link">
                    {label(next)}
                  </button>
                </form>
              ))}
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
