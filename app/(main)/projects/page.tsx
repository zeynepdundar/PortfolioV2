import { pageMetadata } from "@/lib/site";
import Projects from "@/components/sections/projects/Projects";

export const metadata = pageMetadata({
  title: "Projects",
  description:
    "Products I built and shipped, from a quality management system for regulated teams to MyShelfie, a reading journal on the App Store, plus smaller experiments.",
  path: "/projects",
});

export default function ProjectsPage() {
  return <Projects />;
}
