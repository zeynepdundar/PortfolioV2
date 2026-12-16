import { pageMetadata } from "@/lib/site";
import Contact from "@/components/sections/contact/Contact";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Open to frontend and full-stack roles. Write to dundarzey@gmail.com, or find me on GitHub and LinkedIn.",
  path: "/contact",
});

export default function ContactPage() {
  return <Contact />;
}
