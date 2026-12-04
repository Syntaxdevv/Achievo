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
];

export const categories = [
  "All",
  "Professional",
  "Modern",
  "Minimal",
  "Creative",
  "Essential",
];
