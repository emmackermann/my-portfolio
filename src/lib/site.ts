export const site = {
  name: "Name Surname",
  brand: "Name Surname Color",
  role: "Colorist",
  url: "https://example.com",
  description:
    "Name Surname is a freelance colorist grading feature films, documentaries, commercials and music videos.",
  email: "hello@namesurname.com",
  phone: "+00 000 000 000",
  location: "Berlin, Germany",
  socials: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Vimeo", href: "https://vimeo.com" },
    { label: "IMDb", href: "https://imdb.com" },
  ],
  nav: [
    { label: "Portfolio", href: "/color-grading" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
} as const;
