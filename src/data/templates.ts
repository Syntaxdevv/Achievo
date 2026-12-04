import type { ResumeData, ResumeStyle } from "../types/resume";
import { defaultResumeData } from "./defaultResume";

export interface ResumeTemplate {
  id: string;
  name: string;
  category: string;
  description: string;
  style: ResumeStyle;
  features: string[];
  sample: ResumeData;
}

const createSample = (
  personal: Partial<ResumeData["personal"]>,
  experiences: ResumeData["experiences"],
  education: ResumeData["education"],
  technicalSkills: string,
  softSkills: string,
  tools: string,
): ResumeData => ({
  ...defaultResumeData,

  personal: {
    ...defaultResumeData.personal,
    ...personal,
  },

  experiences,
  education,
  technicalSkills,
  softSkills,
  tools,
});

export const templates: ResumeTemplate[] = [
  {
    id: "1",
    name: "The Classic",
    category: "Professional",
    description:
      "A timeless and structured resume design suitable for traditional industries and professional applications.",
    style: "classic",
    features: [
      "Traditional professional layout",
      "Clear section hierarchy",
      "Easy-to-read typography",
    ],
    sample: createSample(
      {
        name: "Rainier David Santos",
        title: "Frontend Developer",
        email: "rainier.santos@email.com",
        phone: "+63 917 123 4567",
        location: "Angeles City, Philippines",
        linkedin: "linkedin.com/in/rainiersantos",
        github: "github.com/rainiersantos",
        portfolio: "rainiersantos.dev",
        summary:
          "Frontend Developer experienced in building responsive and accessible web applications using modern JavaScript technologies.",
      },
      [
        {
          role: "Frontend Developer",
          company: "PixelWorks Studio",
          location: "Angeles City",
          employmentType: "Full-time",
          startDate: "2023",
          endDate: "Present",
          description:
            "Developed responsive interfaces and reusable components for client websites.",
          achievements:
            "Built reusable React components and improved website responsiveness across devices.",
        },
        {
          role: "Junior Web Developer",
          company: "Digital Solutions Co.",
          location: "San Fernando",
          employmentType: "Full-time",
          startDate: "2022",
          endDate: "2023",
          description:
            "Assisted in developing and maintaining business websites.",
          achievements:
            "Maintained existing website features and assisted with frontend development.",
        },
      ],
      [
        {
          degree: "BS Information Technology",
          school: "Angeles University Foundation",
          location: "Angeles City",
          startDate: "2018",
          endDate: "2022",
          achievements:
            "Completed academic projects focused on web development.",
        },
      ],
      "React, TypeScript, JavaScript, HTML, CSS",
      "Communication, Problem Solving, Teamwork",
      "Git, GitHub, Figma, Visual Studio Code",
    ),
  },

  {
    id: "2",
    name: "The Modern",
    category: "Modern",
    description:
      "A contemporary resume layout with a distinctive sidebar and organized professional information.",
    style: "modern",
    features: [
      "Modern sidebar layout",
      "Organized contact information",
      "Distinctive visual hierarchy",
    ],
    sample: createSample(
      {
        name: "Bryan James Anderson",
        title: "UI/UX Designer",
        email: "bryan.anderson@email.com",
        phone: "+63 918 234 5678",
        location: "Quezon City, Philippines",
        linkedin: "linkedin.com/in/bryananderson",
        portfolio: "bryananderson.design",
        summary:
          "Creative UI/UX Designer focused on designing intuitive digital experiences through research, prototyping, and thoughtful visual design.",
      },
      [
        {
          role: "UI/UX Designer",
          company: "Northstar Creative",
          location: "Quezon City",
          employmentType: "Full-time",
          startDate: "2023",
          endDate: "Present",
          description:
            "Designed user interfaces and interactive prototypes for digital products.",
          achievements:
            "Created interactive prototypes using Figma and collaborated with developers on design implementation.",
        },
        {
          role: "Design Assistant",
          company: "Studio Form",
          location: "Manila",
          employmentType: "Part-time",
          startDate: "2021",
          endDate: "2023",
          description: "Supported design projects and prepared visual assets.",
          achievements:
            "Prepared design presentations and visual assets for client projects.",
        },
      ],
      [
        {
          degree: "Bachelor of Multimedia Arts",
          school: "University of the East",
          location: "Manila",
          startDate: "2018",
          endDate: "2022",
          achievements:
            "Completed coursework in visual communication and digital design.",
        },
      ],
      "UI/UX Design, Wireframing, Prototyping, User Research",
      "Creativity, Communication, Collaboration",
      "Figma, Adobe XD, Photoshop, Illustrator",
    ),
  },

  {
    id: "3",
    name: "The Minimalist",
    category: "Minimal",
    description:
      "A clean and simple resume design that puts experience and qualifications first.",
    style: "minimal",
    features: [
      "Minimal visual elements",
      "Clean typography",
      "Simple section spacing",
    ],
    sample: createSample(
      {
        name: "Nathaniel Cruz",
        title: "Software Developer",
        email: "nathaniel.cruz@email.com",
        phone: "+63 919 345 6789",
        location: "Makati, Philippines",
        linkedin: "linkedin.com/in/nathanielcruz",
        github: "github.com/nathanielcruz",
        summary:
          "Software Developer with a strong foundation in application development, problem-solving, and modern programming practices.",
      },
      [
        {
          role: "Software Developer",
          company: "CodeCraft Technologies",
          location: "Makati",
          employmentType: "Full-time",
          startDate: "2023",
          endDate: "Present",
          description:
            "Developed and maintained web-based software applications.",
          achievements:
            "Implemented application features and resolved software issues to improve reliability.",
        },
        {
          role: "Developer Intern",
          company: "Bright Systems Inc.",
          location: "Pasig",
          employmentType: "Internship",
          startDate: "2022",
          endDate: "2023",
          description:
            "Assisted the development team with testing and implementation.",
          achievements:
            "Supported software testing and documentation activities.",
        },
      ],
      [
        {
          degree: "BS Computer Science",
          school: "Holy Angel University",
          location: "Angeles City",
          startDate: "2018",
          endDate: "2022",
          achievements:
            "Completed coursework in programming, databases, and software engineering.",
        },
      ],
      "JavaScript, Python, React, Node.js, SQL",
      "Critical Thinking, Problem Solving, Adaptability",
      "Git, GitHub, VS Code, Postman",
    ),
  },

  {
    id: "4",
    name: "The Executive",
    category: "Professional",
    description:
      "A refined professional layout designed for leadership and management positions.",
    style: "executive",
    features: [
      "Elegant professional styling",
      "Structured experience section",
      "Refined accent details",
    ],
    sample: createSample(
      {
        name: "Sophia Marie Bennett",
        title: "Project Manager",
        email: "sophia.bennett@email.com",
        phone: "+63 920 456 7890",
        location: "Taguig, Philippines",
        linkedin: "linkedin.com/in/sophiabennett",
        summary:
          "Organized Project Manager with experience coordinating teams, managing timelines, and delivering business projects.",
      },
      [
        {
          role: "Project Manager",
          company: "Summit Consulting Group",
          location: "Taguig",
          employmentType: "Full-time",
          startDate: "2022",
          endDate: "Present",
          description:
            "Managed project schedules, coordinated stakeholders, and monitored project progress.",
          achievements:
            "Coordinated cross-functional project teams and improved project tracking and reporting.",
        },
        {
          role: "Project Coordinator",
          company: "Vertex Business Solutions",
          location: "Makati",
          employmentType: "Full-time",
          startDate: "2020",
          endDate: "2022",
          description:
            "Supported project planning and communication between departments.",
          achievements:
            "Assisted in project documentation and stakeholder coordination.",
        },
      ],
      [
        {
          degree: "BS Business Administration",
          school: "De La Salle University",
          location: "Manila",
          startDate: "2016",
          endDate: "2020",
          achievements:
            "Completed coursework in management, business operations, and organizational planning.",
        },
      ],
      "Project Management, Strategic Planning, Reporting",
      "Leadership, Communication, Decision Making",
      "Microsoft Office, Trello, Asana, Jira",
    ),
  },

  {
    id: "5",
    name: "The Contemporary",
    category: "Creative",
    description:
      "A creative layout for designers and professionals who want a distinctive presentation.",
    style: "creative",
    features: [
      "Creative visual styling",
      "Distinctive header",
      "Balanced content layout",
    ],
    sample: createSample(
      {
        name: "Daniel Gabriel Reyes",
        title: "Graphic Designer",
        email: "daniel.reyes@email.com",
        phone: "+63 921 567 8901",
        location: "Pasig, Philippines",
        linkedin: "linkedin.com/in/danielreyes",
        portfolio: "danielreyes.design",
        summary:
          "Graphic Designer passionate about visual storytelling, brand identity, and creating meaningful visual communication.",
      },
      [
        {
          role: "Graphic Designer",
          company: "Canvas Creative Agency",
          location: "Pasig",
          employmentType: "Full-time",
          startDate: "2023",
          endDate: "Present",
          description:
            "Created branding materials, marketing graphics, and digital design assets.",
          achievements:
            "Developed visual identities for client projects and produced digital and print marketing materials.",
        },
        {
          role: "Junior Designer",
          company: "Paperplane Media",
          location: "Manila",
          employmentType: "Full-time",
          startDate: "2021",
          endDate: "2023",
          description:
            "Assisted with graphic design and creative campaign materials.",
          achievements: "Prepared creative assets for marketing campaigns.",
        },
      ],
      [
        {
          degree: "BS Visual Communication",
          school: "University of Santo Tomas",
          location: "Manila",
          startDate: "2017",
          endDate: "2021",
          achievements:
            "Completed projects focused on graphic design and visual storytelling.",
        },
      ],
      "Graphic Design, Branding, Typography, Illustration",
      "Creativity, Collaboration, Attention to Detail",
      "Photoshop, Illustrator, Figma, Canva",
    ),
  },

  {
    id: "6",
    name: "The Essential",
    category: "Essential",
    description:
      "A straightforward and versatile resume layout for a wide range of professional roles.",
    style: "essential",
    features: [
      "Simple professional structure",
      "Versatile layout",
      "Focus on qualifications",
    ],
    sample: createSample(
      {
        name: "Isabella Grace Morgan",
        title: "Marketing Specialist",
        email: "isabella.morgan@email.com",
        phone: "+63 922 678 9012",
        location: "Mandaluyong, Philippines",
        linkedin: "linkedin.com/in/isabellamorgan",
        summary:
          "Marketing Specialist with experience in campaign coordination, digital marketing, and content development.",
      },
      [
        {
          role: "Marketing Specialist",
          company: "BluePeak Digital",
          location: "Mandaluyong",
          employmentType: "Full-time",
          startDate: "2023",
          endDate: "Present",
          description:
            "Coordinated marketing campaigns and prepared digital content.",
          achievements:
            "Supported digital marketing campaigns and prepared marketing reports and content plans.",
        },
        {
          role: "Marketing Assistant",
          company: "Connect Media Group",
          location: "Makati",
          employmentType: "Full-time",
          startDate: "2021",
          endDate: "2023",
          description:
            "Assisted with marketing activities and campaign preparation.",
          achievements:
            "Helped organize campaign materials and marketing documentation.",
        },
      ],
      [
        {
          degree: "BS Marketing Management",
          school: "Far Eastern University",
          location: "Manila",
          startDate: "2017",
          endDate: "2021",
          achievements:
            "Completed coursework in marketing, consumer behavior, and business management.",
        },
      ],
      "Digital Marketing, SEO, Content Creation, Analytics",
      "Communication, Organization, Creativity",
      "Google Analytics, Canva, Meta Business Suite, Microsoft Office",
    ),
  },
];

export const templateCategories = [
  "All",
  "Professional",
  "Modern",
  "Minimal",
  "Creative",
  "Essential",
];
