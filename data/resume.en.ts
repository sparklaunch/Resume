// Everything on the English page (/en). The Korean page (/) lives in resume.ts.
// Both files must export the same names with the same shapes.
import type {FanCard} from "./resume";

export const profile = {
    name: "Jinwook Kim",
    role: "Full-stack developer",
    // 좁은 화면에서 이름(Jinwook\u00a0Kim)과 full\u2011stack이 두 줄로 갈라지지 않게 줄바꿈 없는 공백·하이픈을 씁니다
    headline: "I'm Jinwook\u00a0Kim, a full\u2011stack developer\nwho takes ownership of his code",
    intro:
        "I started out in economics and cost accounting, moved through web design, React, and Flutter, and I'm now training as a full-stack engineer who builds with AI agents.",
    email: "redwoodnatlpark@gmail.com",
    github: "https://github.com/sparklaunch",
    githubLabel: "github.com/sparklaunch",
    location: "Seoul, South Korea",
};

export const fanCards: FanCard[] = [
    {year: "2018", title: "Economics", tone: "peach"},
    {year: "2019", title: "Web design", tone: "sky"},
    {year: "2022", title: "React", tone: "lilac"},
    {year: "2026", title: "AI full-stack", tone: "apricot"},
];

// Commit counts come from each repository's git history, excluding merge commits.
export const projects = [
    {
        slug: "el-camino",
        name: "El Camino",
        subtitle: "Restaurant ordering kiosk",
        kind: "Personal project",
        period: "Sep 29 – Oct 1, 2026",
        tone: "apricot",
        summary:
            "An ordering kiosk web app for a Spanish restaurant. Guests choose dine-in or takeout, browse the menu, add dishes to the cart, and check out.",
        contribution: "I built everything myself, from planning and UI to state management and the mock API.",
        highlights: [
            "Tapping a category scrolls to its dishes, and scrolling highlights the current category",
            "Drag a dish card onto the order list to add it",
            "Totals flip over like an airport departure board (split-flap animation)",
            "Icons for 8 common allergens, in Korean, English, and Spanish",
        ],
        stack: ["Next.js 16", "React 19", "TypeScript", "TanStack Query", "Zustand", "CSS Modules", "json-server"],
        github: "https://github.com/sparklaunch/El-Camino",
        screenshots: [
            {src: "/projects/el-camino-2.webp", caption: "Menu and order list"},
            {src: "/projects/el-camino-3.webp", caption: "Dish details"},
            {src: "/projects/el-camino-1.webp", caption: "Language and order type"},
        ],
    },
    {
        slug: "gachi",
        name: "Gachi-itda",
        subtitle: "Charity Auction",
        kind: "Team project · 4 people",
        period: "Nov 10 – Nov 26, 2026",
        tone: "sky",
        summary:
            "A charity auction site where people auction off items and the winning bids go to donations. Built as a team project in the SeSAC program, as a mock service for learning.",
        contribution: "I made 95 of the team's 137 commits, working on both the frontend and the backend.",
        highlights: [
            "Live bid updates over WebSocket (STOMP)",
            "A scheduler that opens and closes auctions on time",
            "If the top bidder declines, the next-highest bidder gets the chance to win",
            "Point donations, a donor leaderboard, JWT sign-in, and dark mode",
        ],
        stack: ["Next.js 16", "React 19", "TypeScript", "Spring Boot 4", "Java 21", "Spring Security · JWT", "JPA · QueryDSL", "Flyway", "MySQL"],
        github: "https://github.com/SeSAC-Charity-Auction/Charity-Auction",
        screenshots: [
            {src: "/projects/gachi-1.webp", caption: "Auction listings"},
            {src: "/projects/gachi-2.webp", caption: "Auction details and bidding"},
            {src: "/projects/gachi-3.webp", caption: "Donation overview"},
        ],
    },
    {
        slug: "inksight",
        name: "InkSight",
        subtitle: "Rorschach report writing service",
        kind: "Team project · 4 people · in progress",
        period: "Dec 7, 2026 – present",
        tone: "lilac",
        summary:
            "A service for clinical psychologists. They record a Rorschach test, AI suggests the codes, and after review the service produces the structural summary, a draft report, and report files in Word and Hangul formats.",
        contribution: "I've made 533 of the team's 681 commits so far, across the backend, the frontend, and the AI server.",
        highlights: [
            "A recording screen where responses are circled right on the inkblot card",
            "AI code suggestions are rechecked against form quality tables and rules, then confirmed by a person",
            "Automatic structural summary and a draft report you can download as Word (.docx) or Hangul (.hwpx) files",
            "Test responses and reports stored with AES-256 encryption, with an audit log and a 30-day trash",
            "Admin screens for AI accuracy, usage, and cost",
        ],
        stack: ["Next.js 15", "JavaScript", "Spring Boot 4", "Java 21", "FastAPI", "Python", "Claude · OpenAI API", "Apache POI", "H2 · MySQL"],
        github: "https://github.com/sesac-InkSight/InkSight",
        screenshots: [
            {src: "/projects/inksight-2.webp", caption: "Recording a test (card II)"},
            {src: "/projects/inksight-1.webp", caption: "Client list"},
            {src: "/projects/inksight-3.webp", caption: "Announcements"},
        ],
    },
];

export const careers = [
    {
        period: "Nov 2022 – Mar 2023",
        length: "5 months",
        company: "Edutem Co., Ltd.",
        team: "Developer, development team",
        summary: "Built an English-learning app with React and React Native.",
        tags: ["GUI", "Responsive web", "Interfaces"],
        stack: ["React", "React Native"],
    },
    {
        period: "Mar 2020 – Dec 2020",
        length: "10 months",
        company: "Seoul New Deal Youth Jobs, Smart City",
        team: "Developer, development team",
        summary: "Rebuilt the company website with HTML, CSS, and JavaScript.",
        tags: ["Web development"],
        stack: ["HTML", "CSS", "JavaScript"],
    },
    {
        period: "Nov 2018 – Mar 2019",
        length: "5 months",
        company: "Daehan Solution Co., Ltd.",
        team: "Associate, cost management team",
        summary: "Managed costs for automotive parts.",
        tags: ["Cost accounting"],
        stack: [] as string[],
    },
];

export const skills = [
    {
        group: "Frontend",
        note: "Tools for building screens and interactions",
        items: ["React", "TypeScript", "JavaScript (ECMAScript)", "HTML5", "CSS3"],
    },
    {
        group: "Mobile",
        note: "App development from training and work",
        items: ["React Native", "Flutter", "Swift"],
    },
    {
        group: "Backend & data",
        note: "Servers, APIs, and data processing",
        items: ["Java", "Python", "SQL", "REST API", "JSON", "TensorFlow"],
    },
    {
        group: "Collaboration & design",
        note: "Version control and graphics",
        items: ["Git", "GitHub", "Photoshop", "Illustrator"],
    },
];

export const values = ["Responsibility", "Diligence", "Persistence", "Care", "Curiosity"];

export const essays = [
    {
        key: "growth",
        tab: "Background",
        title: "I ran a hands-on booth on my own, from start to finish",
        stat: "6 seats",
        statNote: "Not enough for everyone: some guests waited outside",
        tone: "peach",
        body: "I take responsibility seriously, and I once ran a hands-on booth at a youth event entirely on my own. I joined “Cheongnyeon Gong-ZONE,” a youth event hosted by Swiyoung Company, a virtual company for young adults, as an organizer. I wanted to run a booth with DIY pixel-block kits, which I had been interested in for a while, but when I tried to recruit people, everyone headed for the booths that were trendy at the time. I didn't let that stop me and prepared the booth by myself. I ordered the kits, designed the poster, and even picked the background music. Because I prepared carefully, the six seats I set up weren't enough on the day, people waited outside for a turn, and the program was a success. I will work to be a developer who takes responsibility for his own code.",
    },
    {
        key: "motive",
        tab: "Why I'm applying",
        title: "I want to grow together with the company",
        stat: "Together",
        statNote: "My growth and the team's growth at the same time",
        tone: "sky",
        body: "When I choose a company, what I look for most is the chance for both of us to grow. At Swiyoung Company, a virtual company for young adults, I ran a booth at a youth event, planned a staff outing, made sandwiches for seniors at the welfare center, and interviewed people about youth welfare. These activities helped both the Youngjung Community Welfare Center, which runs Swiyoung Company, and me. The center was able to offer better services, and I gained the confidence that I can do it, too. As a developer, I want to work not only on my own growth but on the company's growth as well.",
    },
    {
        key: "trait",
        tab: "Strengths & weaknesses",
        title: "I work with diligence and write code with care",
        stat: "3 months",
        statNote: "Rebuilding the Dudeoji Ttanggul website with one designer",
        tone: "lilac",
        body: "My strength is diligence. I worked on rebuilding “Dudeoji Ttanggul,” a website for socially isolated young adults, and we only had three months. Working with one designer, I focused on making the site easy to maintain after we left. I built an admin page so staff could post easily, and I cut server costs with AWS Lightsail and an inexpensive domain. In the end we had a site that could run smoothly without me. We ran out of time before deployment, but the staff responded very positively. My weakness is that I'm introverted. I prefer a few deep relationships to many broad ones, and I don't tend to take the lead. But being introverted also means being careful, and I think carefulness is essential for a developer. I will approach every line of code with care and focus on writing clean code.",
    },
    {
        key: "vision",
        tab: "Goals",
        title: "I will see projects through to the end",
        stat: "6 months",
        statNote: "Perfect attendance, 8 hours every Friday, in a youth challenge program",
        tone: "apricot",
        body: "I'm someone who sticks with a project until it's done. In a government youth challenge program, I showed up every Friday for eight hours for six months straight without missing a day, and my manager praised me for it. Few participants had perfect attendance. At Swiyoung Company, I also received an award for never missing an in-person workday. Development doesn't produce results overnight, so I believe persistence is an essential skill. Once I join a team, I'll keep at every task I'm given until it's finished.",
    },
];

export const education = [
    {
        period: "Sep 2026 – Jan 2027",
        title: "Full-Stack Engineer Program with AI Agents",
        organization: "SeSAC (Seoul Youth Job Academy)",
        description: "A frontend and backend full-stack engineering program using Saltlux's AI agents",
        current: true,
    },
    {
        period: "Jul 2024 – Dec 2024",
        title: "Flutter Web & App Full-Stack",
        organization: "SeSAC (Seoul Youth Job Academy)",
        description: "Cross-platform app development with Flutter",
    },
    {
        period: "Aug 2022 – Dec 2022",
        title: "Innovation Camp",
        organization: "Sparta Coding Club",
        description: "Web application development with React",
    },
    {
        period: "Jul 2021 – Dec 2021",
        title: "Data Scientist",
        organization: "Multicampus",
        description: "Big data management with Python and machine learning with TensorFlow",
    },
    {
        period: "Sep 2019 – Feb 2020",
        title: "Digital Web Design",
        organization: "Seoul Jungbu Technical Training Institute",
        description: "Creating web assets with Photoshop, Illustrator, Premiere Pro, and After Effects, and building web pages with HTML, CSS, and JavaScript",
    },
    {
        period: "Mar 2012 – Feb 2018",
        title: "B.A. in Economics, Kyung Hee University",
        organization: "GPA 4.01 / 4.5",
        description: "Four-year bachelor's degree",
    },
];

export const certificates = [
    {date: "Apr 2024", name: "Craftsman Electrician", issuer: "HRD Korea"},
    {date: "Oct 2020", name: "ITQ Presentation (Hancom Show), Grade A", issuer: "Korea Productivity Center"},
    {date: "Sep 2020", name: "ITQ Spreadsheet (Hancell), Grade A", issuer: "Korea Productivity Center"},
    {date: "Jun 2020", name: "TOEIC", issuer: "ETS (Korea Fulbright Commission)"},
    {date: "Mar 2020", name: "GTQ Graphic Technology Qualification, Level 1", issuer: "Korea Productivity Center"},
    {date: "Dec 2019", name: "GTQ Graphic Technology Qualification, Level 2", issuer: "Korea Productivity Center"},
    {
        date: "Jun 2017",
        name: "Computer Specialist in Spreadsheet & Database, Level 1",
        issuer: "Korea Chamber of Commerce and Industry"
    },
    {
        date: "Feb 2017",
        name: "Korean History Proficiency Test, Level 1",
        issuer: "National Institute of Korean History"
    },
    {date: "Mar 2015", name: "Hanja (Chinese Character) Proficiency Test", issuer: "Korean Language Society"},
];

export const award = {
    date: "2018",
    name: "Honorable Mention, Best Lecture Essay Contest",
    issuer: "Kyung Hee University Center for Teaching and Learning",
    description: "Awarded for an essay about a lecture I took that left a strong impression.",
};

export const questions = [
    {
        question: "What roles are you looking for?",
        answer: "Backend, frontend, web, and app developer positions.",
    },
    {
        question: "What types of employment work for you?",
        answer: "Full-time, contract, freelance, and internship positions all work for me.",
    },
    {question: "Where can you work?", answer: "Anywhere in Seoul."},
    {question: "What salary are you expecting?", answer: "I'd like to discuss it after the interview."},
    {
        question: "Which industries interest you?",
        answer: "Solutions, SI, CRM, and ERP, as well as portals, content, and online communities.",
    },
    {
        question: "Where can I see your code?",
        answer: "On GitHub at github.com/sparklaunch.",
    },
];

export const interfaceText = {
    htmlLanguage: "en-US",
    metadataTitle: "Jinwook Kim | Full-stack developer",
    metadataDescription:
        "Resume of Jinwook Kim, a full-stack developer who takes ownership of his code. Experience with React, TypeScript, Flutter, Java, and Python, plus training and certifications.",
    navigation: [
        {href: "#projects", label: "Projects"},
        {href: "#career", label: "Experience"},
        {href: "#skills", label: "Skills"},
        {href: "#story", label: "About me"},
        {href: "#education", label: "Education"},
        {href: "#certificates", label: "Certifications"},
    ],
    contact: "Get in touch",
    languageLabel: "Choose language",
    menuLabel: "Menu",
    skipLabel: "Skip to content",
    heroPhotoAlt: "Portrait of Jinwook Kim",
    contactLabel: "Start the conversation by email",
    experienceChip: "1 yr 8 mo of experience",
    projectsTitle: "Things I've built",
    projectsLead: "One personal project and two team projects. Select a thumbnail to see it larger.",
    projectStackLabel: "Tech stack",
    projectGithub: "View on GitHub",
    projectScreenshotsLabel: "Choose a screen",
    projectScreenshotAlt: "screen",
    careerTitle: "Where I've worked",
    careerLead: "1 year and 8 months in total, moving from cost management to building web and mobile apps.",
    skillsTitle: "Skills",
    skillsLead: "Tools I've used hands-on, at work and in training.",
    seatedAlt: "Jinwook Kim seated in a chair, holding a tablet",
    quote: "Development doesn't pay off overnight, so what I trust most is the strength to stay with something until it's done.",
    storyTitle: ["About me,", "in my own words"],
    storyLead: "Select a topic to read the full text.",
    storyTabsLabel: "Personal statement topics",
    educationTitle: ["Always", "learning"],
    educationLead: "From design and data to React and Flutter. I'm now in a full-stack program built around AI agents.",
    educationCurrent: "In progress",
    certificateTitle: "Certifications & awards",
    certificateLead: "9 certifications and 1 award.",
    questionsTitle: "Before we work together",
    questionsLead: "My preferred working conditions, as questions and answers.",
    callToActionTitle: "Let's talk about what we could build",
    callToActionLead: "Send me an email and I'll get back to you right away.",
    callToActionMail: "Send an email",
    callToActionGithub: "View GitHub",
    writingAlt: "Jinwook Kim seated in a chair, writing in a notebook",
    footerLinks: "Sections",
    footerContact: "Contact",
    footerNote: "Resume current as of December 2026.",
};