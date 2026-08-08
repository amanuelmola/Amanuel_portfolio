import profileImage from '../assets/images/profile_placeholder_1786134277336.jpg';

export const personalInfo = {
  name: "Amanuel Mola",
  title: "IT Professional & Aspiring Full-Stack Developer",
  tagline: "Building practical solutions through web development, database technologies, enterprise applications, and IT support.",
  location: "Addis Ababa, Ethiopia",
  email: "amanuelmola473@gmail.com",
  github: "https://github.com/amanuelmola",
  linkedin: "https://www.linkedin.com/in/amanuel-mola-86b31b26a/",
  profileImage: profileImage,
  bio: "I am an IT student and aspiring software & web developer based in Addis Ababa, Ethiopia. I am continuously developing my practical technical skills through formal education, hands-on training programs, internships, and building real-world application projects.",
  shortBio: "Motivated early-career IT professional with hands-on skills in Web Development, Database Administration, Enterprise Apps, and IT Support.",
};

export const skillsData = [
  {
    category: "Web Development",
    icon: "Code2",
    description: "Building responsive, modern, user-friendly frontend web applications.",
    items: [
      { name: "HTML5", level: "Core Skill", detail: "Semantic markup & structure" },
      { name: "CSS3", level: "Core Skill", detail: "Modern styling, flexbox & grid" },
      { name: "JavaScript", level: "Primary Language", detail: "DOM manipulation & ES6+ logic" },
      { name: "Responsive Design", level: "Core Skill", detail: "Mobile-first & adaptive layouts" },
      { name: "Frontend Development", level: "Core Skill", detail: "Interactive UI & state management" },
      { name: "React", level: "Framework", detail: "Component-based web architecture" },
      { name: "Vite", level: "Build Tool", detail: "Fast modern dev environment" },
    ]
  },
  {
    category: "Programming",
    icon: "Terminal",
    description: "Core programming languages utilized for web and software development.",
    items: [
      { name: "JavaScript", level: "Core Language", detail: "Client & server scripting logic" },
      { name: "Python", level: "Secondary Language", detail: "Scripting, basics & data handling" },
    ]
  },
  {
    category: "Databases",
    icon: "Database",
    description: "Designing, managing, and maintaining structured database systems.",
    items: [
      { name: "SQL", level: "Core Skill", detail: "Querying, joins & data manipulation" },
      { name: "Database Administration", level: "Level 4 Specialty", detail: "System maintenance & security" },
      { name: "Database Design", level: "Core Skill", detail: "Schema design & ER diagrams" },
      { name: "Database Management", level: "Core Skill", detail: "DBMS tools & table relations" },
      { name: "Backup & Recovery", level: "Level 4 Concept", detail: "Data safety & recovery strategies" },
    ]
  },
  {
    category: "IT & Hardware",
    icon: "Wrench",
    description: "Hardware diagnostics, computer maintenance, and computer networking.",
    items: [
      { name: "Computer Maintenance", level: "Certified", detail: "Hardware assembly & repair" },
      { name: "Hardware Troubleshooting", level: "Core Skill", detail: "Diagnosing PC & peripheral issues" },
      { name: "Networking Fundamentals", level: "Certified", detail: "LAN, IP configuration & routers" },
      { name: "IT Support", level: "Core Skill", detail: "User assistance & issue resolution" },
      { name: "System Troubleshooting", level: "Core Skill", detail: "OS errors, drivers & software setup" },
    ]
  },
  {
    category: "Tools & Software",
    icon: "Layers",
    description: "Industry-standard tools and environments used for development and IT workflows.",
    items: [
      { name: "Visual Studio Code", level: "Primary IDE", detail: "Code editing & debugging" },
      { name: "Git", level: "Version Control", detail: "Branching, commits & history" },
      { name: "GitHub", level: "Collaboration", detail: "Repository hosting & project sharing" },
      { name: "Microsoft Office", level: "Office Suite", detail: "Documentation & data reporting" },
    ]
  }
];

export const educationData = [
  {
    institution: "Addis Ababa University",
    degree: "Logistics and Supply Chain Management",
    program: "Extension Program",
    type: "University Higher Education",
    location: "Addis Ababa, Ethiopia",
    status: "Completed Year 2 — Continuing to Year 3",
    statusBadge: "In Progress / Continuing",
    isOngoing: true,
    description: "Currently enrolled at Addis Ababa University through the Extension Program, majoring in Logistics and Supply Chain Management. Successfully completed second year studies and continuing to third year next year.",
    keyAreas: [
      "Logistics & Supply Chain Management",
      "Supply Operations & Distribution",
      "Inventory & Warehousing Principles",
      "Transportation & Material Flow",
      "Completed Year 2 (Year 3 Next Year)",
      "Extension Program Studies"
    ]
  },
  {
    institution: "Addis Ababa Tegbare-id Polytechnic College",
    degree: "Database Administration & Website Development — Level 4",
    type: "Formal Polytechnic Education",
    location: "Addis Ababa, Ethiopia",
    status: "Level 4 Qualification / Practical Training",
    description: "Comprehensive technical program focused on database architecture, web technologies, and enterprise IT management.",
    keyAreas: [
      "Database Administration & SQL",
      "Website Development & Frontend Technologies",
      "Database Design & Management",
      "Backup & Recovery Concepts",
      "Enterprise Application Concepts",
      "System Documentation"
    ]
  }
];

export const trainingData = [
  {
    title: "Web & Enterprise Application Development",
    institution: "Kiyas Training Center",
    duration: "3 Months Practical Training + 1 Month Practical Experience",
    type: "Practical Technical Training & Internship",
    description: "Intensive hands-on training focusing on practical full-stack web and enterprise application workflows.",
    highlights: [
      "Practical Web Development with JavaScript & React",
      "Enterprise Application Architecture",
      "Frontend Layout & Interface Design",
      "Database Integration Concepts",
      "Team-based Technical Development"
    ]
  },
  {
    title: "Computer Maintenance & Networking",
    institution: "Technical Training Center",
    duration: "Certification Program",
    type: "Hardware & Network Training",
    description: "Practical certification covering hardware diagnostics, PC assembly, operating system setup, and computer networking fundamentals.",
    highlights: [
      "Hardware Maintenance & Component Repair",
      "Hardware Troubleshooting & Diagnostics",
      "Networking Fundamentals (LAN, Subnetting, Routers)",
      "IT Support Workflows & Helpdesk Basics"
    ]
  }
];

export const experienceData = [
  {
    title: "Practical Training & Internship Experience",
    role: "IT & Web Development Intern / Trainee",
    type: "Practical Internship Experience",
    location: "Addis Ababa, Ethiopia",
    summary: "Hands-on experience gained through structured technical education, practical training modules, and real-world internship assignments.",
    responsibilities: [
      "Developed responsive frontend website interfaces using HTML, CSS, and JavaScript.",
      "Assisted with database design, writing SQL queries, and managing structured tables.",
      "Performed computer hardware troubleshooting, maintenance, and software installations.",
      "Supported IT helpdesk workflows, resolving technical issues for staff and users.",
      "Collaborated in team-based technical projects during formal training programs."
    ]
  }
];

export const projectsData = [
  {
    id: "merkato",
    title: "MERKATO — E-Commerce Marketplace",
    category: "Web Development",
    status: "Completed",
    statusType: "completed",
    badgeColor: "emerald",
    shortDescription: "A modern e-commerce marketplace platform inspired by Ethiopia's famous Merkato trading hub.",
    fullDescription: "MERKATO is a practical web application showcasing component-based e-commerce features. It includes product browsing, category filtering, search, cart management, and clean user interface components designed for scalability and database integration.",
    technologies: ["React", "JavaScript", "Vite", "HTML5", "CSS3", "Database Concepts"],
    learned: "Mastered component state management, dynamic array filtering, e-commerce cart logic, and modular UI structure in React.",
    features: [
      "Product catalog with search and category filtering",
      "Interactive shopping cart with total calculation",
      "Responsive grid layout for mobile and desktop screens",
      "Structured product data ready for backend API connection",
      "Clean UI feedback for adding items and checkout simulation"
    ],
    demoPreview: {
      type: "ecommerce",
      sampleProducts: [
        { name: "Traditional Ethiopian Coffee Set", price: "1,200 ETB", category: "Crafts" },
        { name: "Handwoven Habesha Dress", price: "3,500 ETB", category: "Apparel" },
        { name: "Leather Travel Bag", price: "2,800 ETB", category: "Accessories" }
      ]
    }
  },
  {
    id: "hospital",
    title: "Hospital Website",
    category: "Web Development",
    status: "Completed",
    statusType: "completed",
    badgeColor: "emerald",
    shortDescription: "A responsive, user-friendly hospital portal for patient information and medical service booking.",
    fullDescription: "Developed during practical technical training, this website presents structured information for medical services, doctor profiles, appointment requests, emergency contact guidance, and departmental overviews.",
    technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
    learned: "Deepened understanding of clear information architecture, accessible UI layout for healthcare users, and DOM form validation.",
    features: [
      "Clean healthcare service navigation and medical department cards",
      "Interactive appointment booking form with instant validation",
      "Emergency contact highlight bar for urgent queries",
      "Responsive layout optimized for smartphones and PCs",
      "Accessible typography and high-contrast medical color scheme"
    ],
    demoPreview: {
      type: "hospital",
      departments: ["General Medicine", "Pediatrics", "Laboratory & Imaging", "Emergency Care"]
    }
  },
  {
    id: "school",
    title: "School Website",
    category: "Web Development",
    status: "Completed",
    statusType: "completed",
    badgeColor: "emerald",
    shortDescription: "An educational website showcasing academic programs, school announcements, and admissions.",
    fullDescription: "A practical school portal created to streamline communication between students, parents, and school administration. Features academic department overviews, event calendars, and enrollment guidance.",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    learned: "Focused on structuring clean navigation hierarchies, user engagement through news updates, and responsive CSS flexbox/grid.",
    features: [
      "Academic programs directory and grade level overviews",
      "School announcements and events timeline",
      "Interactive contact and admissions inquiry form",
      "Mobile-friendly navigation menu and smooth page navigation"
    ],
    demoPreview: {
      type: "school",
      announcements: ["New Academic Term Registration Open", "Parent-Teacher Conference Scheduled", "Annual Science Exhibition"]
    }
  },
  {
    id: "ticketing",
    title: "IT Support Ticketing System",
    category: "IT & Web Development",
    status: "Completed",
    statusType: "completed",
    badgeColor: "emerald",
    shortDescription: "A helpdesk application for logging, assigning, and tracking technical support tickets.",
    fullDescription: "Designed to reflect practical IT support workflows. Enables users to report hardware/software issues, generates tracking ticket IDs, assigns priority levels, and provides an admin view to update ticket status.",
    technologies: ["React", "JavaScript", "CSS3", "Database Concepts", "IT Workflows"],
    learned: "Combined IT support knowledge with frontend engineering to model real-world helpdesk ticket lifecycles and status updates.",
    features: [
      "Ticket creation form with issue categories (Hardware, Network, Software)",
      "Priority assignment (Low, Medium, High, Urgent)",
      "Status tracking dashboard (Open, In Progress, Resolved)",
      "Search and filter tickets by status or priority",
      "Database schema concept for tracking ticket history"
    ],
    demoPreview: {
      type: "ticketing",
      sampleTickets: [
        { id: "TCK-101", issue: "Printer Driver Installation", priority: "Low", status: "Resolved" },
        { id: "TCK-102", issue: "Network Connectivity in Office B", priority: "High", status: "In Progress" },
        { id: "TCK-103", issue: "OS Reinstallation Request", priority: "Medium", status: "Open" }
      ]
    }
  },
  {
    id: "security",
    title: "Security Management System",
    category: "Enterprise Software Concept",
    status: "Concept / Prototype",
    statusType: "prototype",
    badgeColor: "amber",
    shortDescription: "A proposed digital management system concept for security check-in at a training center.",
    fullDescription: "A proposed system concept aimed at replacing manual paper logbooks at institution entrances. Designed for tracking student/visitor entries, verifying authorization, recording restricted objects, and logging exit timestamps.",
    technologies: ["React", "JavaScript", "Database Concepts", "UI Prototype"],
    learned: "Explored security administrative workflows, audit log structures, search filtering for entry records, and administrative dashboard design.",
    features: [
      "Visitor and student entry check-in interface",
      "Restricted item/property logging at entrance",
      "Timestamped entry and exit record tracking",
      "Searchable records database prototype",
      "Administrative security summary dashboard"
    ],
    demoPreview: {
      type: "security",
      conceptNote: "This system is currently designed as a functional concept/prototype demonstrating entrance security workflows and data recording."
    }
  }
];

export const certificationsData = [
  {
    title: "Computer Maintenance & Networking Certification",
    type: "Practical Technical Qualification",
    field: "Hardware & Networking",
    summary: "Certification covering computer hardware diagnostic, assembly, OS configuration, LAN setup, and technical troubleshooting."
  },
  {
    title: "Database Administration & Website Development — Level 4",
    type: "Polytechnic Qualification",
    field: "Addis Ababa Tegbare-id Polytechnic College",
    summary: "Level 4 qualification focusing on SQL database management, web technologies, database backup/recovery, and enterprise systems."
  },
  {
    title: "Web and Enterprise Application Development",
    type: "Practical Training Certificate",
    field: "Kiyas Training Center",
    summary: "Practical program covering modern frontend web development, team-based application building, and practical experience."
  }
];

export const whyWorkWithMe = [
  {
    title: "High Willingness to Learn",
    description: "Constantly expanding my skills in web development, database management, and emerging IT tools with curiosity and discipline.",
    icon: "GraduationCap"
  },
  {
    title: "Practical Project Experience",
    description: "Hands-on experience building e-commerce platforms, helpdesk systems, and web portals through formal training and internships.",
    icon: "Cpu"
  },
  {
    title: "Problem-Solving Mindset",
    description: "Approach technical issues logically — whether debugging code, troubleshooting hardware, or optimizing a database query.",
    icon: "Target"
  },
  {
    title: "Adaptability & Resilience",
    description: "Quick to pick up new frameworks, tools, and technical workflows required for junior developer or IT support roles.",
    icon: "Zap"
  },
  {
    title: "Teamwork & Communication",
    description: "Comfortable collaborating with instructors, team members, and end-users with clarity, respect, and active listening.",
    icon: "Users"
  },
  {
    title: "Strong Work Ethic",
    description: "Honest, reliable, punctual, and dedicated to delivering clean, practical work while continuously growing.",
    icon: "Award"
  }
];
