// src/data/site.js
// Site-wide personal information. Edit values here and every page updates.

export const site = {
  name: "Godrick Narman Mwani",
  handle: "MrNarman",
  location: "Busia, Kenya",
  email: "godricknarman21@gmail.com",
  cv: "/cv/Godrick-Narman-Mwani-CV.pdf",

  intro:
    "Computer Technology graduate building software engineering fundamentals in Go, with a path towards backend and machine learning engineering.",
  currently:
    "Recent work: a laser-based intrusion detection system on two microcontrollers, and a command-line order tracker in Python.",

  links: {
    github: "https://github.com/MrNarman",
    linkedin: "https://www.linkedin.com/in/godrick-mwani/",
    instagram: "https://www.instagram.com/_toshkee.arts/",
  },

  // Navigation items, in display order.
  nav: [
    { label: "Work", href: "/#work" },
    { label: "About", href: "/#about" },
    { label: "Skills", href: "/#skills" },
    { label: "Path", href: "/#path" },
    { label: "Beyond the Code", href: "/#beyond" },
    { label: "Contact", href: "/#contact" },
  ],
};