// src/data/projects.js
// All project content. To add a project, add an object to this list.
// caseStudy: true  -> shows a link to /work/<slug>/ (the page must exist)
// repo: "..."      -> shows a GitHub link; leave "" or omit to hide it

export const projects = [
  {
    slug: "laser-intrusion-detection",
    title: "Laser-Based Intrusion Detection System",
    status: "Final-year project, Maseno University, 2026. Individual work. Prototype.",
    summary:
      "A two-microcontroller prototype that detects when a laser beam is interrupted. An Arduino Mega reads the sensor and runs the local alarm. An ESP32-S3 connects to Wi-Fi, sends Telegram alerts and provides remote monitoring and control through a Blynk dashboard.",
    caseStudy: true,
    details: [
      {
        label: "My part",
        text: "Concept, circuit design and prototype, built on my own. Mega-to-ESP32 integration, the Blynk connection and dashboard, and the programming of each control.",
      },
      {
        label: "What it does",
        text: "The Mega detects beam interruption and runs the buzzer and LEDs. The ESP32-S3 sends a Telegram notification. From the Blynk dashboard you can activate or deactivate the laser, silence the buzzer, control indicator LEDs, view system status and monitor alerts. NTP keeps timestamps accurate.",
      },
      {
        label: "Hardest part",
        text: "Getting the ESP32 and Blynk to communicate reliably, then designing the dashboard and implementing each button’s behaviour.",
      },
      {
        label: "Stack",
        text: "C/C++, PlatformIO, Arduino Mega, ESP32-S3, Blynk IoT, Telegram, NTP, serial communication.",
      },
      {
        label: "Scope",
        text: "An academic prototype, presented to my lecturer and assessed as part of my degree. Not a production system.",
      },
    ],
  },
  {
    slug: "portrait-order-tracker",
    title: "Portrait Order Tracker",
    status: "Python and JSON. Command-line tool. Public repository.",
    summary:
      "Order management for a portrait commission business: creating and updating orders, tracking payments, searching and filtering. Pricing is calculated automatically and orders can only move through valid status transitions. Persistence, business logic, services and terminal interface are kept in separate layers, and the tool copes with missing or corrupted data files while keeping a status history for each order.",
    repo: "https://github.com/MrNarman/portrait-order-tracker.git", //GitHub URL here
  },
  {
    slug: "go-practice",
    title: "Go practice",
    status: "Learning work.",
    summary:
      "Exercises in recursion, pointers, slices, strings and command-line programs, completed during the Zone01 Piscine and in continued practice. Learning and problem-solving work, not production software.",
  },
];