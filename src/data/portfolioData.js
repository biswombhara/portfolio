/**
 * Centralized Portfolio Data Configuration
 * 
 * Update your personal information, experience, projects, skills,
 * and contact links here. All components consume data from this file.
 */

export const portfolioData = {
  // Personal & Hero Information
  personal: {
    name: "Biswombhara Patra",
    initials: "BP",
    logoUrl: "/logo.jpg",
    greeting: "Hello, I'm",
    role: "SAP ABAP Developer",
    titles: [
      "SAP ABAP Development",
      "Full Stack Web Development",
      "Graphics Design",
      "Frontend Development",
      "Digital Freelancing"
    ],
    availability: {
      status: true,
      text: "Available for freelance projects"
    },
    bio: "Experienced SAP ABAP developer building robust enterprise workflows, high-performance web applications, and budget-friendly creative digital solutions for creators and small businesses.",
    location: "Remote / Hybrid (India)",
    email: "biswombhara.patra.100@gmail.com",
    resumeUrl: "/resume.pdf",
    socialLinks: {
      github: "https://github.com/biswombhara",
      linkedin: "https://www.linkedin.com/in/biswombhara-patra",
      instagram: "https://www.instagram.com/biswombhara_patra",
      youtube: "https://www.youtube.com/@biswombhara",
      email: "mailto:biswombhara.patra.100@gmail.com"
    },
    stats: [
      { label: "Years Experience", value: "1+" },
      { label: "Production Apps Built", value: "24+" },
      { label: "Performance Gain Avg.", value: "40%" },
      { label: "Code Quality Rating", value: "A+" }
    ]
  },

  // About Me Section
  about: {
    title: "About Me",
    summary: "SAP ABAP Developer with hands-on experience building enterprise ERP workflows and responsive full-stack web applications.",
    paragraphs: [
      "I am an SAP ABAP Developer at Wipro, working on enterprise ERP workflows, ABAP RESTful Application Programming (RAP), CDS View Entities, and OData V4 services.",
      "In addition to enterprise SAP systems, I have a strong foundation in Full-Stack Web Development using React.js, Node.js, and modern web architectures. I enjoy designing clean, responsive interfaces that connect smoothly to backend APIs and databases.",
      "I value clean code, quick adaptation to new technologies, and straightforward communication to deliver reliable solutions on schedule."
    ]
  },

  // Technical Skills Section (Categorized as requested)
  skills: {
    "Programming Languages": [
      "Java",
      "JavaScript (ES6+)",
      "HTML5",
      "CSS3",
      "C Programming",
      "Python"
    ],
    "SAP Technologies": [
      "SAP ABAP",
      "SAP RICEFW Development",
      "SAP UI5 / OpenUI5",
      "SAP Fiori Elements",
      "SAP BTP (Business Tech Platform)",
      "SAP Gateway & OData Services",
    ],
    "Frontend Development": [
      "React.js",
      "Next.js",
      "State Management (Context)",
      "Responsive UI & Layouts",
      "Web Performance Optimization",
    ],
    "Backend Technologies": [
      "Node.js",
      "Express.js",
      "RESTful APIs",
      "Serverless Functions"
    ],
    "Databases": [
      "SQL",
      "MongoDB",
      "SAP HANA DB"
    ],
    "Developer Tools": [
      "GitHub Copilot",
      "Git & GitHub",
      "Search Engine Optimization",
      "Antigravity",
      "Codex",
    ]
  },

  // Professional Experience
  experience: [
    {
      company: "Wipro",
      role: "SAP ABAP Developer",
      duration: "July, 2026 - Present",
      location: "Bengaluru, India (Hybrid)",
      type: "Full-Time",
      description: "Developing and maintaining SAP ABAP applications, enhancing enterprise workflows, and integrating with modern web interfaces.",
      responsibilities: [
        "Developing end-to-end SAP Fiori applications using ABAP RAP, CDS View Entities, and OData V4, covering database modeling, business logic implementation, service exposure, and Fiori Launchpad deployment.",
        "Designing and implementing custom SAP ERP solutions using Object-Oriented ABAP, DDIC objects, and ALV Reports, with automated production order processing and dynamic financial calculations.",
        "Building advanced Adobe Forms and CDS-based reporting solutions, integrating barcodes, dynamic data binding, and optimized database queries to deliver efficient business reporting."
      ],
      technologies: ["SAP ABAP", "SAP RICEFW", "OData Services", "RAP", "SAP BTP", "SAP JOULE"]
    },
    {
      company: "Apna College",
      role: "Teaching Assistant",
      duration: "July 2024 - October 2025",
      location: "Remote",
      type: "Internship / Part-Time",
      description: "",
      responsibilities: [
        "Identified and resolved critical errors in project development, ensuring smooth and efficient project completion.Thoroughly reviewed codes to maintain code quality and overall project stability.",
        "Provided comprehensive support and guidance to students throughout the entire project life-cycle, from initial development to successful deployment. Communicated effectively with students via chat to provide timely assistance, troubleshoot issues, and facilitate project progress.",
        "Integrated secure role-based access control and OAuth2 single-sign-on workflows."
      ],
      technologies: ["React", "JavaScript", "Node.js", "MongoDB", "Express.js", "Java", "SQL", "Git", "RESTful APIs", "CSS3", "HTML5"]
    },
    {
      company: "InternPe",
      role: "Frontend Developer Intern",
      duration: "May 2023 - June 2023",
      location: "Remote",
      type: "Internship / Part-Time",
      description: "",
      responsibilities: [
        "Developed and maintained web applications using HTML, CSS, and JavaScript.",
        "Implemented responsive design and ensured cross-browser compatibility",
        "Participated in code reviews and provided constructive feedback to other developers."
      ],
      technologies: ["JavaScript", "Bootstrap","TailwindCSS", "CSS3", "HTML5"]
    }
  ],

  // Featured Projects
  projects: [
    {
      id: "project-1",
      title: "Airbnb Clone",
      tagline: "High-throughput operational analytics platform",
      description: "A production-grade, ultra-lightweight telemetry and analytics dashboard capable of rendering dense financial and operational datasets with zero stutter.",
      category: "Full Stack & Performance",
      technologies: ["Node.js", "JavaScript", "TailwindCSS", "Express.js", "RESTful APIs", "MongoDB", "EJS", "MVC Architecture", "Middleware"],
      keyFeatures: [
        "Interactive data visualizations with sub-100ms render response",
        "Lightweight custom virtual scrolling for 10,000+ row tables",
        "Instant light/dark mode adaptation with zero layout shifting",
        "Keyboard shortcut navigation and full screen reader compatibility"
      ],
      githubUrl: "https://github.com/example/omni-metrics-dashboard",
      liveUrl: "https://airbnb-clone-zjms.onrender.com/listings",
      featured: true
    },
    {
      id: "project-2",
      title: "All-Investigatory-Projects",
      tagline: "Ultimate resource for educational materials.",
      description: "A modular, accessible UI system engineered from scratch without bulky CSS frameworks. Features cohesive tokens, semantic elements, and keyboard navigability.",
      category: "Frontend Architecture",
      technologies: ["React", "Pure CSS3", "Design Tokens", "Accessibility (A11y)", "Vite"],
      keyFeatures: [
        "Strict WCAG 2.1 AA contrast ratio adherence across all components",
        "Zero external CSS runtime dependencies, ultra-fast initial parse",
        "Comprehensive focus ring and keyboard trap management",
        "Fluid responsive typography and auto-adjusting spacing scales"
      ],
      githubUrl: "https://github.com/example/nexus-design-tokens",
      liveUrl: "https://example.com/nexus-design-system",
      featured: true
    },
    {
      id: "project-3",
      title: "PulseSync Cloud Workspace",
      tagline: "Real-time collaborative project management interface",
      description: "A streamlined Kanban and task coordination tool designed for engineering leads, featuring instant status updates, local caching, and offline-first workflows.",
      category: "Web Application",
      technologies: ["React", "Modern JavaScript", "IndexedDB", "CSS Grid", "Service Workers"],
      keyFeatures: [
        "Optimistic UI updates for immediate perceived latency",
        "Offline synchronization and resilient conflict resolution",
        "Drag-and-drop board with fluid micro-interactions",
        "Configurable notification feeds and custom project filters"
      ],
      githubUrl: "https://github.com/example/pulse-sync-workspace",
      liveUrl: "https://example.com/pulsesync-app",
      featured: true
    },
    {
      id: "project-4",
      title: "Enterprise SAP Gateway Connector",
      tagline: "Modern web bridge for SAP OData services",
      description: "A developer toolkit and demonstration portal illustrating seamless connectivity between modern React interfaces and SAP backend OData endpoints.",
      category: "Enterprise Systems",
      technologies: ["React", "SAP UI5 / OData", "REST", "Node.js", "Docker"],
      keyFeatures: [
        "Automated schema mapping between OData v2/v4 and React state",
        "JWT and SAP session cookie authentication handlers",
        "Caching layer with intelligent invalidation rules",
        "Comprehensive mock service harness for isolated local dev"
      ],
      githubUrl: "https://github.com/example/sap-gateway-connector",
      liveUrl: "https://example.com/sap-gateway-demo",
      featured: false
    },
    {
      id: "project-5",
      title: "Creator Brand Visuals & YouTube Suite",
      tagline: "High-CTR YouTube thumbnail concepts and channel graphics",
      description: "Custom branding assets, high-contrast YouTube thumbnails, channel banners, and stream graphics crafted for creator engagement and maximum click-through rates.",
      category: "Graphic Design",
      technologies: ["Photoshop", "Figma", "Canva Pro", "Visual Design"],
      keyFeatures: [
        "High-contrast thumbnail compositions optimized for mobile feeds",
        "Cohesive banner and avatar visual hierarchy",
        "Bespoke typographic treatment and color palette selection"
      ],
      githubUrl: "",
      liveUrl: "",
      featured: false
    },
    {
      id: "project-6",
      title: "Local Business Showcase Website",
      tagline: "Responsive business portal with WhatsApp & SEO integration",
      description: "Modern, fast-loading business website designed to give local enterprises a credible digital presence with direct lead capture and mobile-first responsiveness.",
      category: "Web Development",
      technologies: ["React", "HTML5", "Modern CSS", "Mobile-First", "Vite"],
      keyFeatures: [
        "Sub-second First Contentful Paint with zero external framework bloat",
        "Direct inquiry integration via mailto and WhatsApp CTA",
        "Clean responsive breakpoints from 360px mobile to 4K desktop"
      ],
      githubUrl: "",
      liveUrl: "",
      featured: false
    },
    {
      id: "project-7",
      title: "Instagram Carousel & Growth Campaign",
      tagline: "Engagement-focused social media slide deck & strategy",
      description: "Educational carousel series and scheduled visual assets tailored for creator brands, combining structured typography, hook slides, and actionable summaries.",
      category: "Social Media",
      technologies: ["Canva", "Meta Business Suite", "Content Strategy", "Copywriting"],
      keyFeatures: [
        "High-retention slide templates formatted for Instagram 4:5 ratio",
        "Researched hashtag sets and targeted caption copywriting",
        "Consistent brand guidelines and color harmony across posts"
      ],
      githubUrl: "",
      liveUrl: "",
      featured: false
    }
  ],

  // Certifications, Education & Achievements
  credentials: {
    education: [
      {
        degree: "Bachelor of Technology in Computer Science and Engineering",
        institution: "Gandhi Engineering College, Bhubaneswar",
        duration: "2021 - 2025",
        location: "Bhubaneswar, India"
      },
      {
        degree: "Higher Secondary Education (Science)",
        institution: "Jawahar Navodaya Vidyalaya",
        duration: "2019 - 2021",
        location: "Kendujhar, India"
      },
    ],
    certifications: [
      {
        name: "SAP Certified - Back-End Developer - ABAP Cloud",
        issuer: "SAP",
        issueDate: "2026",
        credentialId: "SAP-CERT-884920",
        credentialUrl: "https://www.credly.com/badges/8cf7b13e-8567-4a39-a933-2412c3f05ef9",
        skills: ["SAP Fiori", "SAP UI5", "OData Services", "SAP BTP"]
      },
      {
        name: "DSA with Java",
        issuer: "Apna College",
        issueDate: "2024",
        credentialId: "67c075452003e4d7fd0b4156",
        credentialUrl: "https://mycourse.app/50-672b17223c33c36b830d9022",
        skills: ["Java", "OOPs", "DSA"]
      },
      {
        name: "Full Stack Web Development(MERN)",
        issuer: "Apna College",
        issueDate: "2023",
        credentialId: "66c2ecd2c69b71b2ae0508b6",
        credentialUrl: "https://mycourse.app/B4UJF4McaDDu19Qf6",
        skills: ["HTML", "CSS", "JavaScript", "Node.js", "Express.js", "MongoDB", "React.js", "RESTful APIs", "Git", "SQL"]
      },
      {
        name: "Build with Gemini",
        issuer: "Google Cloud",
        issueDate: "2026",
        credentialId: "76c63c4e-6af6-4172-a1c3-8557c7b3762c",
        credentialUrl: "https://www.credly.com/badges/76c63c4e-6af6-4172-a1c3-8557c7b3762c",
        skills: ["Artificial Intelligence", "Gemini Enterprise", "Prompt Engineering"]
      },
    ]
  },

  // Contact Information
  contact: {
    headline: "Let's Connect",
    subheading: "Have a project in mind, an opportunity to discuss, or just want to talk software architecture? Feel free to reach out.",
    email: "biswombhara.patra.100@gmail.com",
    whatsappNumber: "918480062845", // Replace with your WhatsApp number including country code (e.g. "919876543210")
    location: "Bengaluru, India",
    availabilityNote: "Typically responds within 24 hours.",
    socials: [
      {
        name: "GitHub",
        url: "https://github.com/biswombhara",
        handle: "@biswombhara"
      },
      {
        name: "LinkedIn",
        url: "https://linkedin.com/in/biswombhara",
        handle: "linkedin.com/in/biswombhara"
      },
      {
        name: "Instagram",
        url: "https://www.instagram.com/biswombhara_patra",
        handle: "@biswombhara_patra"
      },
      {
        name: "YouTube",
        url: "https://youtube.com/@biswombhara",
        handle: "@biswombhara"
      },
      {
        name: "Email",
        url: "mailto:biswombhara.patra.100@gmail.com",
        handle: "biswombhara.patra.100@gmail.com"
      }
    ]
  },

  // Creative & Digital Freelance Services (Part-Time / Budget-Friendly)
  freelanceServices: {
    heading: "Creative & Digital Services",
    headline: "Big Ideas. Quality Work. Budget-Friendly Pricing.",
    description: "Looking for professional digital services without spending a fortune? I offer creative and technical solutions at affordable prices, helping individuals, creators, startups and small businesses build their digital presence.",
    badge: "Affordable Freelance Services | Remote Collaboration",
    
    // Budget-friendly branding highlight
    budgetHighlight: {
      title: "Professional Quality Doesn't Have to Be Expensive.",
      badge: "Budget-Friendly Services",
      points: [
        "Affordable pricing tailored to individuals and small teams",
        "Quality-focused delivery with attention to detail",
        "Transparent quotations with no hidden surprises",
        "Flexible project requirements & revisions",
        "Direct communication from start to delivery",
        "Remote collaboration across timezones"
      ]
    },

    // 3 Service Categories
    categories: [
      {
        id: "graphic-design",
        number: "01",
        title: "Graphic Design & Creative Solutions",
        description: "Creative visuals that help your brand stand out and communicate effectively.",
        iconType: "palette",
        includedServices: [
          "Social Media Posters",
          "Instagram & Facebook Creatives",
          "YouTube Thumbnails",
          "YouTube Channel Graphics",
          "Promotional Banners",
          "Infographics",
          "Presentation Design",
          "Basic Branding & Visual Identity",
          "Event Posters",
          "Educational Project Designs"
        ],
        pricingTiers: [
          { label: "Simple designs", price: "Starting from ₹199" },
          { label: "Social media creatives", price: "Starting from ₹299" },
          { label: "YouTube thumbnails", price: "Starting from ₹199" },
          { label: "Presentation design", price: "Custom quotation" }
        ],
        priceNote: "Indicative starting prices, subject to project requirements."
      },
      {
        id: "web-development",
        number: "02",
        title: "Website Design & Development",
        description: "Modern, responsive and lightweight websites that give your business or personal brand a professional online presence.",
        iconType: "globe",
        includedServices: [
          "Personal Portfolio Websites",
          "Business Websites",
          "Landing Pages",
          "Startup Websites",
          "Responsive Website Design",
          "React.js Frontend Development",
          "Website Redesign",
          "Basic SEO-friendly frontend implementation",
          "Website Performance Optimization"
        ],
        pricingTiers: [
          { label: "Basic landing page", price: "Starting from ₹1,499" },
          { label: "Personal portfolio", price: "Starting from ₹2,499" },
          { label: "Small business website", price: "Starting from ₹3,999" },
          { label: "Custom React.js projects", price: "Custom quotation" }
        ],
        priceNote: "Pricing depends on the number of pages, functionality and project complexity."
      },
      {
        id: "social-media",
        number: "03",
        title: "Social Media Management & Growth Support",
        description: "Consistent, engaging and professionally managed social media content to help individuals, creators and businesses maintain their online presence.",
        iconType: "share",
        includedServices: [
          "Social Media Account Management",
          "Content Calendar Planning",
          "Post Scheduling",
          "Content Creation",
          "Instagram Content Management",
          "Facebook Page Management",
          "YouTube Content Planning",
          "Caption Writing",
          "Hashtag Research",
          "Basic Performance Analytics"
        ],
        pricingTiers: [
          { label: "Basic content planning", price: "Starting from ₹499" },
          { label: "Social media content packages", price: "Starting from ₹999" },
          { label: "Monthly management", price: "Custom quotation" }
        ],
        priceNote: "Advertising expenditure, paid promotions and additional production costs are not automatically included."
      }
    ],

    // Freelance Availability
    availability: {
      headline: "Have a Project in Mind?",
      description: "Whether you need a creative design, a modern website or consistent social media support, let's discuss your requirements and find a solution that fits your budget.",
      badges: [
        "Part-Time Freelance",
        "Remote Projects",
        "Individuals & Small Businesses Welcome"
      ]
    }
  },

  // Beyond Code / Personal Interests Tab (Update these with your real favourites!)
  beyondCode: {
    tag: "Beyond Code",
    heading: "More About Me",
    subheading: "Outside of SAP & coding — here are my favourite movies, web series, songs on repeat, and everyday interests.",
    watchlist: [
      {
        title: "Interstellar",
        type: "Movie",
        genre: "Sci-Fi • Drama",
        year: "2014",
        note: "An unforgettable blend of science, emotion, and Hans Zimmer's score."
      },
      {
        title: "Mr. Robot",
        type: "Web Series",
        genre: "Tech Thriller • Psychological",
        year: "2015–2019",
        note: "One of the most realistic depictions of cybersecurity and systems thinking on screen."
      },
      {
        title: "The Social Network",
        type: "Movie",
        genre: "Biography • Tech",
        year: "2010",
        note: "Sharp dialogue and pure builder energy from start to finish."
      },
      {
        title: "Dark",
        type: "Web Series",
        genre: "Sci-Fi • Mystery",
        year: "2017–2020",
        note: "Mind-bending storytelling where every single detail connects."
      }
    ],
    // Playlist: Add `audioUrl: "/music/your-song.mp3"` (put files in public/music/)
    // OR paste a Spotify / YouTube link in `url` to embed the real player directly!
    // Tracks without either will play a built-in ambient synth preview.
    playlist: [
      {
        title: "Midnight City",
        artist: "M83",
        vibe: "Synthwave • Late Night Focus",
        note: "Go-to track for deep coding and UI design sessions.",
        audioUrl: "",
        url: ""
      },
      {
        title: "Cornfield Chase",
        artist: "Hans Zimmer",
        vibe: "Instrumental • Cinematic",
        note: "Keeps the mind locked in when solving tough bugs.",
        audioUrl: "",
        url: ""
      },
      {
        title: "Blinding Lights",
        artist: "The Weeknd",
        vibe: "Synth-Pop • High Energy",
        note: "Great energy boost during evening workouts or commutes.",
        audioUrl: "",
        url: ""
      },
      {
        title: "Kun Faya Kun",
        artist: "A.R. Rahman",
        vibe: "Soulful • Acoustic",
        note: "Timeless track to unwind and reset after a long sprint.",
        audioUrl: "",
        url: ""
      }
    ],
    interests: [
      {
        category: "Creative",
        title: "Visual Design & Video Thumbnails",
        description: "Experimenting with typography, color contrast, and visual storytelling for YouTube and social media.",
        tags: ["Photoshop", "Canva", "UI Aesthetics"]
      },
      {
        category: "Reading",
        title: "Atomic Habits — James Clear",
        description: "A practical favorite on building small daily systems that compound into big results.",
        tags: ["Productivity", "Mindset"]
      },
      {
        category: "Tech Curiosity",
        title: "AI Workflows & Productivity Tools",
        description: "Exploring how generative AI and automation can speed up everyday development and creative work.",
        tags: ["Gemini", "Automation", "Side Projects"]
      },
      {
        category: "Offline",
        title: "Music, Cinema & Weekend Drives",
        description: "Stepping away from screens for good cinema, discovering new tracks, and recharging outdoors.",
        tags: ["Cinema", "Playlists", "Travel"]
      }
    ]
  }
};
