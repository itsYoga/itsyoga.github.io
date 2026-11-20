// Who the site belongs to and where to reach them. Every page reads these,
// so a changed link is changed in one place.

export const site = {
  name: "YuJia Liang",
  url: "https://yujialiang.com",
  // The address in two parts, joined only in the browser (lib/email.ts), so it
  // never appears whole in the HTML or the scripts a scraper reads.
  emailUser: "ch993115",
  emailDomain: "gmail.com",
  resume: "/YuJia_resume.pdf",
};

export const socials = {
  github: "https://github.com/itsYoga",
  linkedin: "https://www.linkedin.com/in/yujia-liang-77ab022a7/",
  instagram: "https://www.instagram.com/yogaliang0702/",
  spotify: "https://open.spotify.com/user/21t6mkxonp73ou4n3ahjddbkq?si=78805a09a5b0464a",
};

export const pages = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/photography", label: "Photography" },
];
