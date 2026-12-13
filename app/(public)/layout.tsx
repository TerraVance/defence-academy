import { EnquiryRoot } from "@/components/enquiry-panel";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getHomePage } from "@/lib/content";
import { campus } from "@/lib/facilities";

export const dynamic = "force-dynamic";

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const home = await getHomePage();
  const displayPhone = home.profile.phone.trim() || campus.phone;
  return (
    <EnquiryRoot
      courses={home.courses.map((course) => ({ id: course.id, name: course.name }))}
      turnstileSiteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? ""}
    >
      <div className="flex min-h-screen flex-col">
        <SiteHeader phone={displayPhone} />
        <div className="flex-1">{children}</div>
        <SiteFooter phone={displayPhone} email={home.profile.email} city={home.profile.city} />
      </div>
    </EnquiryRoot>
  );
}
