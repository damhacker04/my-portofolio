import { fullName, github, instagram, linkedin, portrait } from "@/data/profile";
import { canonicalUrl, serializeJsonLd } from "@/lib/seo";

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": canonicalUrl("/#person"),
  name: fullName,
  url: canonicalUrl("/"),
  image: canonicalUrl(portrait),
  jobTitle: "Web Developer",
  homeLocation: {
    "@type": "City",
    name: "Jakarta",
    containedInPlace: { "@type": "Country", name: "Indonesia" },
  },
  sameAs: [github, linkedin, instagram],
};

export default function PersonJsonLd() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(person) }} />;
}
