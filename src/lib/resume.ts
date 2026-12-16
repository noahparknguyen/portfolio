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
        program: "FSWEP",
        employer: "Department of National Defence",
        workplace: "Hybrid",
        when: "Feb 2025 – Dec 2025",
        note: "Worked on a small team, using Microsoft Power Platform to build internal tools for other teams within DND.",
        bullets: [
            "Built most of a Power Apps tool, still in use, that replaced the team lead’s manual tracking of every initiative’s client, budget, assigned staff, and status, including a staged form from the business analyst’s flow charts where later sections stayed locked until approval or launch.",
            "Automated the setup that followed each approval with Power Automate, creating Teams channels, group chats, and SharePoint folders, and notifying staff of new assignments with details and links.",
            "Cleaned over 12,000 course completion records so each course’s English and French versions counted as one, then built a Power BI report in Power Query and DAX with totals by fiscal year, quarter, participant type, and language.",
            "Designed and built the front end for a proof-of-concept AI chatbot in React, Tailwind CSS, and Vite, connecting it to a teammate’s AI service to answer questions about a policy manual of over 400 pages, with page references.",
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
            "Wrote about 100 manual test cases for newly finished features and ran over 200, regression tests included, for R3, the college’s project to replace its student information system.",
            "Tested each user role with its own login and checked page layouts on a phone, logging bugs in Azure DevOps with steps to reproduce them and setting up meetings with developers to discuss them.",
        ],
    },
    {
        title: "Application Developer",
        program: "Co-op",
        employer: "FINTRAC",
        workplace: "Hybrid",
        when: "Jan 2024 – Apr 2024",
        note: "Fixed various bugs in the team's codebase and API documentation.",
        bullets: [
            "Wrote a Java tool, alone and from scratch, that updated API documentation from live data, cutting about 8 hours of manual work to minutes, and listed each endpoint in a JSON file so data could change without code changes.",
            "Added JUnit tests for the regex patterns that checked incoming forms, fixed bugs such as missing French translations, and built small features.",
        ],
    },
];

export const projects = [
    {
        name: "CHIP-8 Emulator",
        link: "chip8.noahpn.dev",
        when: "Dec 2026",
        bullets: [
            "Wrote a CHIP-8 emulator in C and compiled it to WebAssembly with Emscripten so it runs in the browser.",
            "Built a JavaScript debugger with CPU, stack, disassembly, and memory panels, and stepping forward and back.",
        ],
    },
    {
        name: "Tallgrass",
        link: "tallgrass.noahpn.dev",
        when: "Dec 2026",
        bullets: [
            "Built an Astro and Tailwind CSS site to compare Pokémon stats, check type matchups, and plan a team.",
            "Rendered every page on Cloudflare Workers with no client-side JavaScript, from saved PokéAPI data.",
        ],
    },
];

// The full list, as the PDF shows it. The page picks a few of these.
export const skills = [
    {
        heading: "Languages",
        items: ["Java", "JavaScript", "C", "HTML", "CSS", "DAX"],
    },
    { heading: "Frontend", items: ["React", "Astro", "Tailwind CSS", "Vite"] },
    {
        heading: "Backend",
        items: ["Spring Boot", "Node.js", "PostgreSQL", "REST APIs"],
    },
    {
        heading: "Tools",
        items: ["Git", "Maven", "Azure DevOps", "Linux", "JSON"],
    },
    {
        heading: "Testing",
        items: [
            "JUnit",
            "manual testing",
            "regression testing",
            "test case design",
        ],
    },
    {
        heading: "Power Platform",
        items: [
            "Power Apps",
            "Power Automate",
            "Power BI",
            "Power Query",
            "SharePoint",
        ],
    },
    { heading: "Practices", items: ["Agile", "Scrum", "CI/CD"] },
    { heading: "Spoken", items: ["English", "French (basic)"] },
] as const;

export type Skill = (typeof skills)[number]["items"][number];

export const education = {
    credential:
        "Advanced Diploma, Computer Engineering Technology – Computing Science",
    short: "Advanced diploma in computing science",
    school: "Algonquin College",
    city: "Ottawa, ON",
    href: "https://www.algonquincollege.com/sat/program/computer-engineering-technology-computing-science/",
    when: "Jan 2023 – Apr 2026",
    gpa: "3.78",
};
