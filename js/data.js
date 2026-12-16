/* ============================================================
   PORTFOLIO DATA  -  the ONLY file you need to edit.
   Keep the quotes "..." and commas , exactly as they are.
   Save, upload this one file to GitHub, and the site updates.
   ============================================================ */
window.PORTFOLIO_DATA = {

  /* ---------- Basic details ---------- */
  profile: {
    name: "Ram Madhav",
    initials: "RM",
    headline: "CSE",
    meta: "B.E. Computer Science · 2nd Year · Sri Venkateswara College of Engineering · Sirkali",
    email: "rammadhavoff@gmail.com",
    location: "Sirkali",
    siteUrl: "https://mrrammadhav.github.io/portfolio/",
    /* Extra buttons under the hero. Add or delete lines freely. */
    social: [
      { label: "GitHub", url: "https://github.com/mrrammadhav" }
    ]
  },

  /* ---------- Resume (file must exist in assets/resume/) ---------- */
  resume: {
    file: "assets/resume/Ram_Madhav_Resume.pdf",
    title: "Ram Madhav · Resume",
    subtitle: "One page · ATS-friendly PDF · Graduating May 2029"
  },

  /* ---------- About ---------- */
  about: {
    lead: "Aspiring database and software professional with solid knowledge of SQL and relational database design, seeking an opportunity to grow and add value to a dynamic organization",
    interests: ["Reading", "Online/Story Games", "Traveling"],
    /* icon can be: study, work, calendar, location, globe */
    facts: [
      { icon: "study",    label: "Studying",   value: "B.E. Computer Science" },
      { icon: "work",     label: "College",    value: "Sri Venkateswara College of Engineering" },
      { icon: "calendar", label: "Graduating", value: "May 2029" },
      { icon: "location", label: "Location",   value: "Sirkali" },
      { icon: "globe",    label: "Languages",  value: "English, Tamil" }
    ]
  },

  /* ---------- Skills (the count on top is calculated automatically) ---------- */
  skills: [
    { group: "Programming languages", items: ["Python", "C", "C++"] }
  ],

  /* ---------- Education ---------- */
  education: [
    {
      school: "Sri Venkateswara College of Engineering",
      degree: "B.E. Computer Science · Anna University",
      years: "2025 – 2029",
      score: "CGPA 7.2"
    }
  ],

  /* ---------- Certifications ---------- */
  certifications: [
    { name: "Deep Learning for Developers", issuer: "Infosys", date: "September 21, 2026", url: "" },
    { name: "AI Prompts: Prompting Techniques", issuer: "", date: "December 8, 2026", url: "assets/certificates/ai-prompting-techniques.pdf" }
  ],

  /* ---------- Problems solved (total is calculated automatically) ---------- */
  solved: [
    { site: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/profile/rammadh0cy7?tab=activity", count: 3 },
    { site: "LeetCode",      url: "https://leetcode.com/u/rammadhavoff/",                           count: 3 }
  ],

  /* ============================================================
     PROJECTS
     Two ways to add a project tile:

     1) AUTOMATIC  - add just the GitHub repo name to "repos".
        The site reads that repo's README and builds the tile.
        The README must start with the standard header
        (title, > description, Tech, Tools, AI Tools, Live site,
        Repository). See README.md for the template.
        - If "AI Tools" has something (e.g. Claude), the tile goes
          under "Vibe Coded Projects"; if it is empty or "None",
          it goes under "Own Coding Projects".

     2) MANUAL - add an entry to "manual" and fill in the fields.
        category: "college", "vibe" or "own".
        Leave live / source as "" if there is no link.
     ============================================================ */
  projects: {
    githubUser: "mrrammadhav",

    /* AUTOMATIC: just repo names (use "owner/repo" for someone else's repo) */
    repos: [
      "campus-arcade",
      "familyfin"
    ],

    /* MANUAL */
    manual: [
      {
        category: "college",
        title: "Train Ticket Management",
        description: "A software application that automates how railway tickets are booked, managed and tracked. It replaces manual counters and paperwork with a centralized database, so passengers and railway staff can handle everything quickly and accurately.",
        points: [
          { title: "Passenger registration and login", text: "stores user details securely." },
          { title: "Train search", text: "finds trains by source, destination, date and class." },
          { title: "Ticket booking", text: "reserves seats, assigns berths, and calculates…" }
        ],
        tech: ["MySQL", "Python"],
        tools: [],
        aiTools: [],
        live: "",
        source: "",
        note: "Team member · Oct 2026"
      }
    ],

    /* Headings and the message shown when a group has no tiles yet */
    groups: {
      college: { title: "College Projects",       tag: "College project", empty: "College projects will be added here." },
      personal: { title: "Personal Projects" },
      vibe:    { title: "Vibe Coded Projects",     sub: "Built with AI assistance",          tag: "Vibe coding", empty: "Projects built with AI assistance will be added here." },
      own:     { title: "Own Coding Projects",     sub: "Written by me, from scratch",       tag: "Own coding",  empty: "Projects I code myself without AI help will be added here." }
    }
  }
};
