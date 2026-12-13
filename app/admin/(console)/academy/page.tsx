import { redirect } from "next/navigation";
import { AcademyForm } from "@/components/academy-form";
import { getAcademyEditor } from "@/lib/content";

export default async function AcademyPage() {
  const editor = await getAcademyEditor();
  if (!editor) redirect("/admin/login");

  return (
    <main>
      <h1 className="mb-4 text-[28px] font-bold">Academy</h1>
      <AcademyForm
        profile={editor.profile}
        faculty={editor.faculty}
        testimonials={editor.testimonials}
        faqs={editor.faqs}
      />
    </main>
  );
}
