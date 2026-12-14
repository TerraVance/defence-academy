import "server-only";
import { cache } from "react";
import { guideCourses, guideFaqs, guideProfile, type ProofFact } from "@/lib/guide-copy";

export const getHomePage = cache(async function getHomePage() {
  return {
    profile: {
      id: "default-profile",
      ...guideProfile,
      proofFacts: guideProfile.proofFacts
        .filter((fact: ProofFact) => fact.label.trim() && fact.value.trim())
        .slice(0, 3),
    },
    faculty: [] as { id: string; name: string; role: string; credential: string; sortOrder: number }[],
    results: [] as { id: string; studentName: string; exam: string; quote: string; sortOrder: number }[],
    questions: guideFaqs.filter((row) => row.answer.trim().length > 0).slice(0, 5),
    courses: guideCourses.map((course) => ({
      ...course,
      published: true,
    })),
  };
});
