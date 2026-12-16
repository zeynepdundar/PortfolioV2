import { pageMetadata, SITE } from "@/lib/site";
import Intro from "@/components/sections/intro/Intro";

export const metadata = pageMetadata({
  description:
    "Software engineer building web and mobile products, from enterprise systems to independently shipped apps. Open to frontend and full-stack roles.",
  path: "/",
});

/** Tells search engines who the site belongs to, and links the GitHub and LinkedIn profiles to it. */
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.name,
  url: SITE.url,
  image: `${SITE.url}/images/profile.png`,
  jobTitle: "Software Engineer",
  description: "Frontend and full-stack software engineer building web and mobile products.",
  email: `mailto:${SITE.email}`,
  alumniOf: { "@type": "CollegeOrUniversity", name: "Istanbul Technical University" },
  knowsAbout: ["Frontend architecture", "React", "Next.js", "TypeScript", "Angular", "Node.js", "React Native"],
  sameAs: [SITE.github, SITE.linkedin],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        // Escape "<" so no string in the data can close the script tag
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
      />
      <Intro />
    </>
  );
}
