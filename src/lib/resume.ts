// The facts behind the resume page and the PDF (src/exports/full-resume.astro),
// kept in one place so they always agree. The page shows the short versions.

export const title = "Software Developer";
export const location = "British Columbia, Canada";

export const contact = {
  email: "noahparknguyen@gmail.com",
  site: { label: "noahpn.dev", href: "https://noahpn.dev" },
  github: {
    label: "github.com/noahparknguyen",
    href: "https://github.com/noahparknguyen",
  },
  linkedin: {
    label: "linkedin.com/in/noahparknguyen",
    href: "https://www.linkedin.com/in/noahparknguyen",
  },
};

// The page shows each job's note, and the PDF its bullets.
export const jobs = [
  {
    title: "Junior Developer",
    program: "Federal Student Work Experience Program (FSWEP)",
    employer: "Department of National Defence",
    workplace: "Hybrid",
    when: "Feb 2025 – Dec 2025",
    note: "Worked on a small team, using Microsoft Power Platform to build internal tools for other teams within DND.",
    bullets: [
      "Built most of a Power Apps project tracker, still in use, that replaced the team lead’s manual tracking and holds each project’s client, budget, staff, and status. Showed it in weekly demos and adjusted it based on feedback.",
      "Turned a business analyst’s flow charts into the tracker’s form, with later steps locked until approval or launch.",
      "Automated project setup with Power Automate: approving a project creates its Teams channel, group chat, and SharePoint folders, and assigning staff sends them the project’s details and links.",
      "Built a Power BI report on course completions for another team, using Power Query and DAX. Cleaned over 12,000 records first, so that each course’s English and French versions counted as one.",
      "Designed and built the front end of a proof-of-concept AI chatbot in React and Tailwind CSS. It answered questions about a policy manual of over 400 pages, using a teammate’s AI service.",
    ],
  },
  {
    title: "Student Tester",
    program: "Co-op",
    employer: "Algonquin College",
    workplace: "Remote",
    when: "Sep 2024 – Dec 2024",
    note: "Helped create and run manual test cases for the school's new student information system.",
    bullets: [
      "Wrote about 100 manual test cases and ran over 200 for the college’s new student information system.",
      "Tested as each type of user, and on a phone. Logged bugs in Azure DevOps with steps to reproduce them, and set up meetings with developers to discuss them.",
    ],
  },
  {
    title: "Application Developer",
    program: "Co-op",
    employer: "FINTRAC",
    fullName:
      "Financial Transactions and Reports Analysis Centre of Canada (FINTRAC)",
    workplace: "Hybrid",
    when: "Jan 2024 – Apr 2024",
    note: "Wrote a Java tool that updated the team's API documentation, and fixed small bugs.",
    bullets: [
      "Wrote a Java program, alone and from scratch, that updated the team’s API documentation from live data. It cut a manual check of about 8 hours to minutes.",
      "Designed it around a settings file, so that items could be added or removed without changing the code.",
      "Added JUnit tests for the rules that checked incoming forms, fixed minor bugs, and built small features.",
    ],
  },
];

export const projects = [
  {
    name: "CHIP-8 Emulator",
    link: "chip8.noahpn.dev",
    when: "Dec 2026",
    bullets: [
      "Wrote an emulator in C for CHIP-8, a 1970s game language, and compiled it to WebAssembly for the browser.",
      "Built a debugger in JavaScript that can pause a game, step through it, and show its instructions and memory.",
    ],
  },
  {
    name: "Tallgrass",
    link: "tallgrass.noahpn.dev",
    when: "Dec 2026",
    bullets: [
      "Built an Astro and Tailwind CSS website for comparing Pokémon, checking type matchups, and planning a team.",
      "Used a Node.js script to save data from a public API ahead of time, so that the site never has to call it.",
    ],
  },
];

// The full list, as the PDF shows it. The resume page picks a few of these.
export const skills = [
  {
    heading: "Languages",
    items: ["Java", "JavaScript", "SQL", "C", "HTML", "CSS"],
  },
  {
    heading: "Web",
    items: ["React", "Tailwind CSS", "Astro", "Node.js", "REST APIs"],
  },
  {
    heading: "Microsoft tools",
    items: [
      "Power Apps",
      "Power Automate",
      "Power BI (Power Query, DAX)",
      "SharePoint",
      "Azure DevOps",
    ],
  },
  {
    heading: "Testing",
    items: [
      "manual testing",
      "regression testing",
      "test case writing",
      "JUnit",
    ],
  },
  { heading: "Tools and process", items: ["Git", "Linux", "Agile (Scrum)"] },
  { heading: "Spoken", items: ["English", "French (basic)"] },
];

export const education = {
  credential:
    "Advanced Diploma, Computer Engineering Technology – Computing Science",
  short: "Advanced diploma in computing science",
  school: "Algonquin College",
  city: "Ottawa, ON",
  href: "https://www.algonquincollege.com/sat/program/computer-engineering-technology-computing-science/",
  when: "Jan 2023 – Apr 2026",
  gpa: "3.78",
  capstone:
    "Main developer on a team of five that built a website analysis tool for an outside client, which now runs its own copy. Ran most of the client meetings: prepared the agendas, discussed features, and asked for feedback.",
};
