import { AcademySection } from "@/components/academy-section";
import { CourseList } from "@/components/course-list";
import { EnquirySteps } from "@/components/enquiry-steps";
import { FacultyList } from "@/components/faculty-list";
import { GroundSpirit } from "@/components/ground-spirit";
import { Hero } from "@/components/hero";
import { PathwaysStrip } from "@/components/pathways-strip";
import { Questions } from "@/components/questions";
import { Results } from "@/components/results";
import { getHomePage } from "@/lib/content";

export default async function HomePage() {
  const home = await getHomePage();
  return (
    <main id="top">
      <Hero
        title={home.profile.heroTitle}
        subtitle={home.profile.heroSubtitle}
        facts={home.profile.proofFacts}
        phone={home.profile.phone}
      />
      <PathwaysStrip />
      <AcademySection about={home.profile.about} />
      <CourseList courses={home.courses} />
      <GroundSpirit />
      <FacultyList people={home.faculty} />
      <Results items={home.results} />
      <EnquirySteps />
      <Questions items={home.questions} />
    </main>
  );
}
