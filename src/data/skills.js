// src/data/skills.js
/**
 * @typedef {Object} SkillGroup
 * @property {string} title
 * @property {string[]} items
 * @property {string} [note]
 */

/** @type {SkillGroup[]} */
export const skills = [
  {
    title: "Working with",
    items: [
      "Python",
      "C/C++ for microcontrollers",
      "Git",
      "Linux (Ubuntu)",
      "SQL and MySQL fundamentals",
      "ICT support and network troubleshooting",
    ],
  },
  {
    title: "Learning now",
    items: ["Go", "Data structures and algorithms", "JavaScript"],
  },
  {
    title: "Familiar",
    items: ["Java", "HTML and CSS"],
    note: "Direction, not claimed as skills: machine learning, AI agents, robotics.",
  },
];