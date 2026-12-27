import { notFound } from "next/navigation";
import LandingPage from "../landing-page";
import LandingPageB from "../landing-page-b";
import { projects, withVariant } from "../projects";

// Pages on the redesign, with the design tag each one uses in the funnel (see
// DESIGNS in app/funnel/store.js). The other pages still use the original.
// null: always had this design, so there's no before/after to tag.
const REDESIGNS = { remodels: "b", adus: "adus-b", additions: "additions-b", coffee: null };

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(projects).map((project) => ({ project }));
}

export async function generateMetadata({ params }) {
  const project = projects[(await params).project];
  return { title: `${project.title} | CC Builders` };
}

export default async function ProjectPage({ params, searchParams }) {
  const project = projects[(await params).project];
  if (!project) notFound();
  // ?v=<variant> swaps the hero copy and photo (see `variants` in projects.js).
  if (project.slug in REDESIGNS) {
    const { v } = await searchParams;
    return <LandingPageB project={withVariant(project, v)} design={REDESIGNS[project.slug]} />;
  }
  return <LandingPage project={project} />;
}
