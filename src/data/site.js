// src/data/site.js
// Site-wide personal information. Edit values here and every page updates.

export const site = {
  name: "Godrick Narman Mwani",
  handle: "MrNarman",
  location: "Busia, Kenya",
  email: "godricknarman21@gmail.com",

  links: {
    github: "https://github.com/MrNarman",
    linkedin: "https://www.linkedin.com/in/godrick-mwani/",
    instagram: "https://www.instagram.com/_toshkee.arts/",
  },

  // Navigation items, in display order. href "/#work" means
  // "the #work section of the homepage", so it also works from other pages.
  nav: [
    { label: "Work", href: "/#work" },
    { label: "About", href: "/#about" },
    { label: "Skills", href: "/#skills" },
    { label: "Path", href: "/#path" },
    { label: "Beyond the Code", href: "/#beyond" },
    { label: "Contact", href: "/#contact" },
  ],
};