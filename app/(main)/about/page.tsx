import { pageMetadata } from "@/lib/site";
import About from "@/components/sections/about/About";

export const metadata = pageMetadata({
  title: "About",
  description:
    "Frontend-focused software engineer building web and mobile products since 2018, with a B.S. in Computer Engineering from Istanbul Technical University.",
  path: "/about",
});

export default function AboutPage() {
  return <About />;
}
