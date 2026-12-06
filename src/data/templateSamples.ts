import { defaultResumeData } from "./defaultResume";
import type {
  ResumePersonal,
  ResumeExperience,
  ResumeEducation,
} from "../types/resume";
import type { Template } from "../components/templates/TemplateCard";

const createPersonal = (
  name: string,
  title: string,
  email: string,
  phone: string,
  location: string,
  summary: string,
): ResumePersonal => ({
  ...defaultResumeData.personal,
  name,
  title,
  email,
  phone,
  location,
  summary,
});

const createExperience = (
  role: string,
  company: string,
  location: string,
  startDate: string,
  endDate: string,
  description: string,
  achievements: string,
): ResumeExperience => ({
  role,
  company,
  location,
  employmentType: "Full-time",
  startDate,
  endDate,
  description,
  achievements,
});

const createEducation = (
  degree: string,
  school: string,
  location: string,
  startDate: string,
  endDate: string,
  achievements: string,
): ResumeEducation => ({
  degree,
  school,
  location,
  startDate,
  endDate,
  achievements,
});

export const templates: Template[] = [
  {
    id: 1,
    name: "The Classic",
    category: "Professional",
    description: "A timeless layout with a clear and organized presentation.",
    style: "classic",
    sample: {
      ...defaultResumeData,
      personal: createPersonal(
        "Rainier David Santos",
        "Frontend Developer",
        "rainier.santos@email.com",
        "+63 917 234 5678",
        "Angeles City, Philippines",
        "Detail-oriented Frontend Developer with experience creating responsive and user-friendly web interfaces. Passionate about clean code, accessible design, and building practical digital solutions.",
      ),
      experiences: [
        createExperience(
          "Frontend Developer",
          "PixelWorks Studio",
          "Angeles City, Philippines",
          "2024",
          "Present",
          "Developed responsive website interfaces using React and TypeScript. Collaborated with designers to translate layouts into functional web experiences and improved usability across devices.",
          "Improved website responsiveness and helped deliver reusable interface components.",
        ),
        createExperience(
          "Web Development Intern",
          "Digital Solutions Co.",
          "San Fernando, Philippines",
          "2023",
          "2024",
          "Assisted in building and maintaining company websites. Fixed interface issues, tested responsive layouts, and helped improve existing components.",
          "Contributed to website maintenance and interface testing.",
        ),
      ],
      education: [
        createEducation(
          "Bachelor of Science in Information Technology",
          "Angeles University Foundation",
          "Angeles City, Philippines",
          "2021",
          "2025",
          "Completed coursework in web development, programming, and database management.",
        ),
      ],
      technicalSkills: "HTML, CSS, JavaScript, TypeScript, React, Tailwind CSS",
      softSkills: "Problem Solving, Communication, Teamwork, Adaptability",
      tools: "Git, GitHub, Visual Studio Code, Figma",
    },
  },
  {
    id: 2,
    name: "The Modern",
    category: "Modern",
    description: "A contemporary layout with strong visual hierarchy.",
    style: "modern",
    sample: {
      ...defaultResumeData,
      personal: createPersonal(
        "Bryan James Anderson",
        "UI/UX Designer",
        "bryan.anderson@email.com",
        "+63 918 456 7890",
        "Quezon City, Philippines",
        "Creative UI/UX Designer focused on designing intuitive digital experiences. Skilled in user research, wireframing, prototyping, and creating consistent interfaces that balance usability and visual clarity.",
      ),
      experiences: [
        createExperience(
          "UI/UX Designer",
          "Northstar Creative",
          "Quezon City, Philippines",
          "2023",
          "Present",
          "Designed website and mobile application interfaces. Created wireframes and interactive prototypes, gathered feedback, and worked with developers to maintain design consistency.",
          "Created design systems and interactive prototypes for digital products.",
        ),
        createExperience(
          "Design Assistant",
          "Studio Form",
          "Manila, Philippines",
          "2022",
          "2023",
          "Prepared design assets, organized interface components, and supported the team in developing visual concepts for client projects.",
          "Supported the production of client design materials and interface assets.",
        ),
      ],
      education: [
        createEducation(
          "Bachelor of Science in Multimedia Arts",
          "University of the East",
          "Manila, Philippines",
          "2018",
          "2022",
          "Focused on digital design, visual communication, and multimedia production.",
        ),
      ],
      technicalSkills:
        "UI Design, UX Design, Wireframing, Prototyping, User Research",
      softSkills: "Creativity, Collaboration, Communication, Critical Thinking",
      tools: "Figma, Adobe Photoshop, Adobe Illustrator",
    },
  },
  {
    id: 3,
    name: "The Minimalist",
    category: "Minimal",
    description:
      "A distraction-free design that keeps your qualifications in focus.",
    style: "minimal",
    sample: {
      ...defaultResumeData,
      personal: createPersonal(
        "Nathaniel Cruz",
        "Software Developer",
        "nathaniel.cruz@email.com",
        "+63 919 345 6781",
        "Makati City, Philippines",
        "Software Developer with a strong foundation in application development and problem solving. Enjoys learning new technologies and creating reliable software that addresses real-world needs.",
      ),
      experiences: [
        createExperience(
          "Junior Software Developer",
          "CodeCraft Technologies",
          "Makati City, Philippines",
          "2024",
          "Present",
          "Built and maintained application features, assisted with debugging, and worked with the development team to improve code quality and application performance.",
          "Contributed to application features and resolved software issues.",
        ),
        createExperience(
          "IT Intern",
          "Bright Systems Inc.",
          "Pasig City, Philippines",
          "2023",
          "2024",
          "Supported software testing, documented technical issues, and assisted developers with routine maintenance tasks.",
          "Assisted with testing and technical documentation.",
        ),
      ],
      education: [
        createEducation(
          "Bachelor of Science in Computer Science",
          "Holy Angel University",
          "Angeles City, Philippines",
          "2020",
          "2024",
          "Studied software development, algorithms, and database systems.",
        ),
      ],
      technicalSkills: "JavaScript, Python, Java, React, Node.js, SQL",
      softSkills: "Critical Thinking, Problem Solving, Adaptability",
      tools: "Git, GitHub, Visual Studio Code, Postman",
    },
  },
  {
    id: 4,
    name: "The Executive",
    category: "Professional",
    description:
      "A refined and structured resume for experienced professionals.",
    style: "executive",
    sample: {
      ...defaultResumeData,
      personal: createPersonal(
        "Sophia Marie Bennett",
        "Project Manager",
        "sophia.bennett@email.com",
        "+63 920 567 8912",
        "Taguig City, Philippines",
        "Organized Project Manager with experience coordinating teams, managing project timelines, and communicating with stakeholders. Focused on delivering quality results through effective planning and collaboration.",
      ),
      experiences: [
        createExperience(
          "Project Manager",
          "Summit Consulting Group",
          "Taguig City, Philippines",
          "2022",
          "Present",
          "Managed project schedules, coordinated cross-functional teams, monitored deliverables, and communicated progress updates to stakeholders.",
          "Coordinated project delivery and maintained communication across teams.",
        ),
        createExperience(
          "Project Coordinator",
          "Vertex Business Solutions",
          "Makati City, Philippines",
          "2019",
          "2022",
          "Assisted with project planning, meeting coordination, documentation, and tracking project milestones to support timely delivery.",
          "Supported project planning and milestone tracking.",
        ),
      ],
      education: [
        createEducation(
          "Bachelor of Science in Business Administration",
          "De La Salle University",
          "Manila, Philippines",
          "2015",
          "2019",
          "Completed studies in business management and organizational leadership.",
        ),
      ],
      technicalSkills:
        "Project Planning, Risk Management, Budget Management, Reporting",
      softSkills: "Leadership, Communication, Decision Making, Organization",
      tools: "Microsoft Excel, Microsoft Project, PowerPoint, Trello",
    },
  },
  {
    id: 5,
    name: "The Contemporary",
    category: "Creative",
    description:
      "A distinctive layout for creative professionals and designers.",
    style: "creative",
    sample: {
      ...defaultResumeData,
      personal: createPersonal(
        "Daniel Gabriel Reyes",
        "Graphic Designer",
        "daniel.reyes@email.com",
        "+63 921 678 9012",
        "Pasig City, Philippines",
        "Creative Graphic Designer with a passion for visual storytelling and brand identity. Experienced in developing digital assets, marketing materials, and cohesive visual concepts for different audiences.",
      ),
      experiences: [
        createExperience(
          "Graphic Designer",
          "Canvas Creative Agency",
          "Pasig City, Philippines",
          "2023",
          "Present",
          "Created brand assets, promotional materials, and social media graphics. Worked with clients to understand creative requirements and deliver consistent visual designs.",
          "Produced branding materials and digital campaign graphics.",
        ),
        createExperience(
          "Junior Graphic Designer",
          "Paperplane Media",
          "Manila, Philippines",
          "2021",
          "2023",
          "Assisted with layout design, image editing, and production of digital and print materials while following brand guidelines.",
          "Helped prepare print and digital design materials.",
        ),
      ],
      education: [
        createEducation(
          "Bachelor of Fine Arts in Visual Communication",
          "University of Santo Tomas",
          "Manila, Philippines",
          "2017",
          "2021",
          "Focused on graphic design, typography, and visual communication.",
        ),
      ],
      technicalSkills:
        "Graphic Design, Branding, Typography, Layout Design, Visual Communication",
      softSkills:
        "Creativity, Attention to Detail, Collaboration, Communication",
      tools: "Adobe Photoshop, Adobe Illustrator, Figma, Canva",
    },
  },
  {
    id: 6,
    name: "The Essential",
    category: "Essential",
    description: "A straightforward and readable layout for a focused profile.",
    style: "essential",
    sample: {
      ...defaultResumeData,
      personal: createPersonal(
        "Isabella Grace Morgan",
        "Marketing Specialist",
        "isabella.morgan@email.com",
        "+63 922 789 0123",
        "Mandaluyong City, Philippines",
        "Marketing Specialist with experience supporting digital campaigns, preparing content, and analyzing audience engagement. Interested in developing effective marketing strategies and building strong brand communication.",
      ),
      experiences: [
        createExperience(
          "Marketing Specialist",
          "BluePeak Digital",
          "Mandaluyong City, Philippines",
          "2023",
          "Present",
          "Supported digital marketing campaigns, prepared social media content, monitored campaign performance, and coordinated with internal teams.",
          "Assisted in managing digital campaigns and monitoring engagement.",
        ),
        createExperience(
          "Marketing Assistant",
          "Connect Media Group",
          "Makati City, Philippines",
          "2021",
          "2023",
          "Assisted in content planning, market research, campaign preparation, and organizing marketing materials for different projects.",
          "Supported content planning and marketing research activities.",
        ),
      ],
      education: [
        createEducation(
          "Bachelor of Science in Marketing Management",
          "Far Eastern University",
          "Manila, Philippines",
          "2017",
          "2021",
          "Studied marketing strategy, consumer behavior, and brand management.",
        ),
      ],
      technicalSkills:
        "Digital Marketing, Content Creation, Market Research, Analytics",
      softSkills: "Communication, Creativity, Organization, Time Management",
      tools: "Canva, Google Analytics, Meta Business Suite, Microsoft Office",
    },
  },

  {
    id: 7,
    name: "The Nordic",
    category: "Modern",
    description: "A spacious and balanced layout with understated Scandinavian styling.",
    style: "nordic",
    sample: {
      ...defaultResumeData,
      personal: createPersonal(
        "Ethan Alexander Moore",
        "Product Designer",
        "ethan.moore@email.com",
        "+63 917 456 1234",
        "Cebu City, Philippines",
        "Product Designer focused on creating accessible and intuitive digital experiences. Experienced in translating user needs into thoughtful interfaces and practical design solutions.",
      ),
      experiences: [
        createExperience(
          "Product Designer",
          "Nord Studio",
          "Cebu City, Philippines",
          "2023",
          "Present",
          "Designed user journeys, wireframes, and high-fidelity interfaces for web and mobile products. Collaborated with developers to maintain design consistency.",
          "Delivered reusable interface components and improved product usability.",
        ),
      ],
      education: [
        createEducation(
          "Bachelor of Science in Information Technology",
          "University of Cebu",
          "Cebu City, Philippines",
          "2019",
          "2023",
          "Focused on interface design and application development.",
        ),
      ],
      technicalSkills: "UI Design, UX Research, Wireframing, Prototyping",
      softSkills: "Creativity, Collaboration, Problem Solving",
      tools: "Figma, FigJam, Adobe Illustrator",
    },
  },
  {
    id: 8,
    name: "The Compact",
    category: "Minimal",
    description: "A space-efficient layout that prioritizes relevant information.",
    style: "compact",
    sample: {
      ...defaultResumeData,
      personal: createPersonal(
        "Lucas Miguel Garcia",
        "IT Support Specialist",
        "lucas.garcia@email.com",
        "+63 918 234 5678",
        "Manila, Philippines",
        "IT Support Specialist experienced in troubleshooting computer systems, assisting users, and maintaining reliable workplace technology.",
      ),
      experiences: [
        createExperience(
          "IT Support Specialist",
          "CoreTech Solutions",
          "Manila, Philippines",
          "2023",
          "Present",
          "Provided technical support, diagnosed common hardware and software issues, and maintained workstation systems.",
          "Improved issue tracking and supported day-to-day IT operations.",
        ),
      ],
      education: [
        createEducation(
          "Bachelor of Science in Information Technology",
          "Polytechnic University of the Philippines",
          "Manila, Philippines",
          "2019",
          "2023",
          "Completed coursework in networking and computer systems.",
        ),
      ],
      technicalSkills: "Computer Troubleshooting, Networking, Windows, Hardware",
      softSkills: "Communication, Organization, Patience",
      tools: "Microsoft 365, Windows, Remote Support Tools",
    },
  },
  {
    id: 9,
    name: "The Academic",
    category: "Professional",
    description: "A structured academic resume for education and research backgrounds.",
    style: "academic",
    sample: {
      ...defaultResumeData,
      personal: createPersonal(
        "Olivia Mae Thompson",
        "Research Assistant",
        "olivia.thompson@email.com",
        "+63 919 345 6789",
        "Quezon City, Philippines",
        "Research Assistant with an academic background in data analysis, documentation, and research coordination. Interested in contributing to evidence-based projects and educational initiatives.",
      ),
      experiences: [
        createExperience(
          "Research Assistant",
          "Knowledge Research Center",
          "Quezon City, Philippines",
          "2023",
          "Present",
          "Assisted with literature reviews, data organization, research documentation, and preparation of project reports.",
          "Supported research documentation and data organization.",
        ),
      ],
      education: [
        createEducation(
          "Bachelor of Arts in Psychology",
          "Ateneo de Manila University",
          "Quezon City, Philippines",
          "2019",
          "2023",
          "Completed academic research projects and coursework in research methods.",
        ),
      ],
      technicalSkills: "Research Methods, Data Analysis, Academic Writing",
      softSkills: "Critical Thinking, Attention to Detail, Communication",
      tools: "Microsoft Excel, SPSS, Google Workspace",
    },
  },
  {
    id: 10,
    name: "The Tech",
    category: "Modern",
    description: "A technology-focused two-column layout for technical professionals.",
    style: "tech",
    sample: {
      ...defaultResumeData,
      personal: createPersonal(
        "Adrian Paul Rivera",
        "Full Stack Developer",
        "adrian.rivera@email.com",
        "+63 920 567 8912",
        "Makati City, Philippines",
        "Full Stack Developer experienced in building web applications, developing APIs, and maintaining reliable application features using modern development tools.",
      ),
      experiences: [
        createExperience(
          "Full Stack Developer",
          "ByteForge Technologies",
          "Makati City, Philippines",
          "2023",
          "Present",
          "Developed frontend interfaces and backend application features. Integrated APIs, maintained databases, and collaborated with the development team.",
          "Delivered reusable application features and API integrations.",
        ),
        createExperience(
          "Junior Web Developer",
          "WebCore Solutions",
          "Pasig City, Philippines",
          "2022",
          "2023",
          "Assisted with website development, bug fixes, and application testing.",
          "Contributed to website maintenance and feature improvements.",
        ),
      ],
      education: [
        createEducation(
          "Bachelor of Science in Computer Science",
          "Mapua University",
          "Manila, Philippines",
          "2018",
          "2022",
          "Studied software engineering, programming, and database systems.",
        ),
      ],
      technicalSkills: "React, TypeScript, Node.js, REST APIs, SQL",
      softSkills: "Problem Solving, Teamwork, Adaptability",
      tools: "Git, GitHub, VS Code, Postman, Docker",
    },
  },
  {
    id: 11,
    name: "The Portfolio",
    category: "Creative",
    description: "A project-focused design for showcasing creative work and achievements.",
    style: "portfolio",
    sample: {
      ...defaultResumeData,
      personal: createPersonal(
        "Gabriella Rose Flores",
        "Visual Designer",
        "gabriella.flores@email.com",
        "+63 921 678 9012",
        "Davao City, Philippines",
        "Visual Designer specializing in brand identity, digital content, and creative direction. Passionate about building meaningful visual experiences through thoughtful design.",
      ),
      experiences: [
        createExperience(
          "Visual Designer",
          "Studio Bloom",
          "Davao City, Philippines",
          "2023",
          "Present",
          "Created brand identities, digital campaign assets, and visual materials for clients across different industries.",
          "Developed cohesive visual assets for multiple creative projects.",
        ),
      ],
      education: [
        createEducation(
          "Bachelor of Fine Arts in Visual Communication",
          "University of Mindanao",
          "Davao City, Philippines",
          "2019",
          "2023",
          "Focused on visual storytelling, branding, and digital design.",
        ),
      ],
      technicalSkills: "Brand Identity, Graphic Design, Typography, Layout Design",
      softSkills: "Creativity, Collaboration, Communication",
      tools: "Adobe Photoshop, Illustrator, Figma, Canva",
    },
  },
  {
    id: 12,
    name: "The Elegant",
    category: "Professional",
    description: "A refined two-column design with elegant typography and accents.",
    style: "elegant",
    sample: {
      ...defaultResumeData,
      personal: createPersonal(
        "Charlotte Anne Williams",
        "Business Development Manager",
        "charlotte.williams@email.com",
        "+63 922 789 0123",
        "Taguig City, Philippines",
        "Business Development Manager experienced in client relations, strategic planning, and identifying growth opportunities. Focused on building productive partnerships and supporting sustainable business growth.",
      ),
      experiences: [
        createExperience(
          "Business Development Manager",
          "Crestline Group",
          "Taguig City, Philippines",
          "2022",
          "Present",
          "Managed client relationships, researched business opportunities, and coordinated proposals with internal teams.",
          "Strengthened client communication and supported business development initiatives.",
        ),
        createExperience(
          "Business Development Associate",
          "Meridian Partners",
          "Makati City, Philippines",
          "2020",
          "2022",
          "Assisted with market research, client presentations, and partnership coordination.",
          "Supported client outreach and preparation of business proposals.",
        ),
      ],
      education: [
        createEducation(
          "Bachelor of Science in Business Administration",
          "University of the Philippines",
          "Quezon City, Philippines",
          "2016",
          "2020",
          "Focused on business management and organizational strategy.",
        ),
      ],
      technicalSkills: "Business Development, Market Research, Strategic Planning",
      softSkills: "Leadership, Negotiation, Communication",
      tools: "Microsoft Office, Salesforce, PowerPoint",
    },
  },
  {
    id: 13,
    name: "The Swiss",
    category: "Professional",
    description: "A precise editorial layout inspired by Swiss typography and clean visual hierarchy.",
    style: "swiss",
    sample: {
      ...defaultResumeData,
      personal: createPersonal(
        "Alexander James Miller",
        "Business Analyst",
        "alexander.miller@email.com",
        "+63 917 321 4567",
        "Makati City, Philippines",
        "Analytical Business Analyst experienced in process improvement, data interpretation, and translating business requirements into practical solutions."
      ),
      experiences: [
        createExperience(
          "Business Analyst",
          "Northbridge Solutions",
          "Makati City, Philippines",
          "2023",
          "Present",
          "Gathered business requirements, documented workflows, and coordinated with technical teams to improve internal processes.",
          "Helped streamline reporting workflows and improve project documentation."
        )
      ],
      education: [
        createEducation(
          "Bachelor of Science in Information Systems",
          "University of the Philippines",
          "Quezon City, Philippines",
          "2019",
          "2023",
          "Studied business processes, information systems, and data management."
        )
      ],
      technicalSkills: "Business Analysis, Process Mapping, Data Analysis, SQL",
      softSkills: "Critical Thinking, Communication, Problem Solving",
      tools: "Microsoft Excel, Power BI, Jira, Google Workspace",
    },
  },
  {
    id: 14,
    name: "The Corporate",
    category: "Corporate",
    description: "A structured professional layout with a confident corporate presentation.",
    style: "corporate",
    sample: {
      ...defaultResumeData,
      personal: createPersonal(
        "Michael Anthony Carter",
        "Operations Manager",
        "michael.carter@email.com",
        "+63 918 234 5678",
        "Taguig City, Philippines",
        "Operations Manager experienced in coordinating business operations, improving team workflows, and maintaining service quality through organized planning."
      ),
      experiences: [
        createExperience(
          "Operations Manager",
          "Pinnacle Business Group",
          "Taguig City, Philippines",
          "2022",
          "Present",
          "Oversaw daily operations, coordinated department activities, and monitored operational performance.",
          "Improved internal coordination and supported operational efficiency."
        )
      ],
      education: [
        createEducation(
          "Bachelor of Science in Business Administration",
          "De La Salle University",
          "Manila, Philippines",
          "2018",
          "2022",
          "Focused on business operations and management."
        )
      ],
      technicalSkills: "Operations Management, Reporting, Workflow Planning, Budget Monitoring",
      softSkills: "Leadership, Organization, Communication, Decision Making",
      tools: "Microsoft Excel, PowerPoint, Trello, SAP",
    },
  },
  {
    id: 15,
    name: "The Monochrome",
    category: "Minimal",
    description: "A black-and-white editorial design with clean typography and restrained styling.",
    style: "monochrome",
    sample: {
      ...defaultResumeData,
      personal: createPersonal(
        "Nathaniel James Brooks",
        "Content Writer",
        "nathaniel.brooks@email.com",
        "+63 919 456 7890",
        "Quezon City, Philippines",
        "Content Writer skilled in producing clear, engaging, and informative written materials for digital platforms and professional audiences."
      ),
      experiences: [
        createExperience(
          "Content Writer",
          "Wordsmith Media",
          "Quezon City, Philippines",
          "2023",
          "Present",
          "Researched and developed articles, website content, and editorial materials while maintaining consistent writing standards.",
          "Produced informative content for multiple digital platforms."
        )
      ],
      education: [
        createEducation(
          "Bachelor of Arts in Communication",
          "University of Santo Tomas",
          "Manila, Philippines",
          "2019",
          "2023",
          "Studied journalism, media writing, and communication."
        )
      ],
      technicalSkills: "Content Writing, Editing, Research, SEO Writing",
      softSkills: "Creativity, Attention to Detail, Time Management",
      tools: "Google Docs, Microsoft Word, Grammarly, WordPress",
    },
  },
  {
    id: 16,
    name: "The Graduate",
    category: "Graduate",
    description: "An entry-level layout that highlights education, skills, and academic projects.",
    style: "graduate",
    sample: {
      ...defaultResumeData,
      personal: createPersonal(
        "Daniel Miguel Torres",
        "Computer Science Graduate",
        "daniel.torres@email.com",
        "+63 920 345 6789",
        "Angeles City, Philippines",
        "Recent Computer Science graduate with foundational knowledge of web development, programming, and database management. Eager to contribute technical skills while continuing to learn."
      ),
      experiences: [
        createExperience(
          "Web Development Intern",
          "BrightCode Technologies",
          "Angeles City, Philippines",
          "2024",
          "2025",
          "Assisted in developing website components, testing responsive layouts, and documenting application features.",
          "Contributed to frontend development tasks and website testing."
        )
      ],
      education: [
        createEducation(
          "Bachelor of Science in Computer Science",
          "Holy Angel University",
          "Angeles City, Philippines",
          "2021",
          "2025",
          "Completed academic projects involving web applications, programming, and database systems."
        )
      ],
      technicalSkills: "HTML, CSS, JavaScript, React, Python, SQL",
      softSkills: "Adaptability, Teamwork, Communication, Problem Solving",
      tools: "Visual Studio Code, Git, GitHub, Figma",
    },
  },
  {
    id: 17,
    name: "The Meridian",
    category: "Modern",
    description: "A calm two-column design with balanced spacing and subtle natural tones.",
    style: "meridian",
    sample: {
      ...defaultResumeData,
      personal: createPersonal(
        "Isabelle Marie Bennett",
        "Human Resources Specialist",
        "isabelle.bennett@email.com",
        "+63 921 567 8901",
        "Pasig City, Philippines",
        "Human Resources Specialist experienced in recruitment coordination, employee documentation, and supporting positive workplace experiences."
      ),
      experiences: [
        createExperience(
          "HR Specialist",
          "Evergreen Holdings",
          "Pasig City, Philippines",
          "2023",
          "Present",
          "Coordinated recruitment activities, maintained employee records, and assisted with onboarding and internal HR processes.",
          "Supported recruitment coordination and employee onboarding."
        )
      ],
      education: [
        createEducation(
          "Bachelor of Science in Psychology",
          "Far Eastern University",
          "Manila, Philippines",
          "2019",
          "2023",
          "Studied organizational behavior and human development."
        )
      ],
      technicalSkills: "Recruitment, Employee Relations, HR Documentation, Onboarding",
      softSkills: "Communication, Empathy, Organization, Confidentiality",
      tools: "Microsoft Office, Google Workspace, HRIS Platforms",
    },
  },
  {
    id: 18,
    name: "The Asymmetric",
    category: "Creative",
    description: "A distinctive offset layout with expressive spacing and a modern visual structure.",
    style: "asymmetric",
    sample: {
      ...defaultResumeData,
      personal: createPersonal(
        "Gabriel Alexander Rivera",
        "Creative Developer",
        "gabriel.rivera@email.com",
        "+63 922 456 7890",
        "Cebu City, Philippines",
        "Creative Developer combining frontend development and visual design to build engaging digital experiences. Interested in interactive interfaces and thoughtful user experiences."
      ),
      experiences: [
        createExperience(
          "Creative Developer",
          "Form and Function Studio",
          "Cebu City, Philippines",
          "2023",
          "Present",
          "Built interactive website interfaces, translated design concepts into reusable components, and collaborated on creative digital projects.",
          "Developed interactive web experiences and reusable UI components."
        )
      ],
      education: [
        createEducation(
          "Bachelor of Science in Information Technology",
          "University of San Carlos",
          "Cebu City, Philippines",
          "2019",
          "2023",
          "Focused on web development, interface design, and multimedia technologies."
        )
      ],
      technicalSkills: "React, TypeScript, UI Development, Responsive Design, CSS",
      softSkills: "Creativity, Collaboration, Adaptability",
      tools: "Figma, GitHub, Visual Studio Code, Adobe Illustrator",
    },
  },
];

export const categories = [
  "All",
  "Professional",
  "Modern",
  "Minimal",
  "Creative",
  "Essential",
  "Corporate",
  "Graduate",
];

