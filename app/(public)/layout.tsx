import { EnquiryRoot } from "@/components/enquiry-panel";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getHomePage } from "@/lib/content";

export const dynamic = "force-dynamic";

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const home = await getHomePage();
  return (
    <EnquiryRoot
      courses={home.courses.map((course) => ({ id: course.id, name: course.name }))}
      turnstileSiteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? ""}
    >
      <SiteHeader phone={home.profile.phone} />
      <div className="mx-auto w-[min(1120px,calc(100%-40px))]">
        {children}
        <SiteFooter phone={home.profile.phone} email={home.profile.email} city={home.profile.city} />
      </div>
    </EnquiryRoot>
  );
}
