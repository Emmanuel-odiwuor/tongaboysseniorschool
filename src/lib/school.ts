export const school = {
  name: "Tonga Boys Senior School",
  formerName: "Tonga Boys Secondary School",
  motto: "ASPIRE FOR EXCELLENCE",
  type: ["Public", "Boys", "Boarding", "C2", "Regular"],
  location: "Suba, Homa Bay, Nyanza, Kenya",
  uic: "L8WJ",
  knec: "41709201",
  principal: "Mr. Kennedy Ojero",
  phone: "0722 329 676",
  phoneHref: "tel:+254722329676",
  whatsappHref: "https://wa.me/254722329676",
  email: "tongaboys@yahoo.com",
  emailHref: "mailto:tongaboys@yahoo.com",
} as const;

export const navItems = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/academics", label: "Academics" },
  { to: "/admissions", label: "Admissions" },
  { to: "/school-life", label: "School Life" },
  { to: "/gallery", label: "Gallery" },
  { to: "/news", label: "News" },
  { to: "/contact", label: "Contact" },
] as const;

export const newsItems = [
  {
    tag: "Admissions",
    title: "Grade 10 places for learners joining after KJSEA",
    body: "Tonga Boys Senior School receives Grade 10 learners after the Kenya Junior School Education Assessment. Families can contact the school office for guidance on reporting.",
  },
  {
    tag: "School App",
    title: "The Tonga Boys Senior School App is here",
    body: "Students, teachers, parents, staff and alumni can now follow fees, results, homework, school news and activities in one place, even without internet.",
  },
  {
    tag: "Senior School",
    title: "From Secondary School to Senior School",
    body: "Formerly Tonga Boys Secondary School, the school now serves Grade 10 to Grade 12 learners under Competency Based Education.",
  },
] as const;

export function pageHead(title: string, description: string) {
  const full = `${title} | Tonga Boys Senior School`;
  return {
    meta: [
      { title: full },
      { name: "description", content: description },
      { property: "og:title", content: full },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  };
}
