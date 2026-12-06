# Achievo

**Build a resume that moves your career forward.**

Achievo is a resume builder web application that helps users create, customize, and export professional resumes. It provides editable resume sections, multiple resume templates, and a live preview so users can see their changes as they build their document.

## Features

- **Multiple Resume Templates** — Choose from different resume designs for different professional needs.
- **JSON-Based Templates** — Resume template configurations are organized using JSON files.
- **Resume Editor** — Add and edit personal information, professional summaries, work experience, education, skills, and other resume sections.
- **Live Resume Preview** — See your resume update while editing.
- **Customizable Design** — Adjust resume font sizes and paper settings.
- **PDF Export** — Export your completed resume as a PDF document.
- **Word Export** — Download your resume in Word format.
- **Responsive Interface** — Use the application across different screen sizes.
- **Animated UI** — Smooth transitions and interactions for a more engaging experience.

## Tech Stack

| Technology | Purpose |
|---|---|
| React | User interface |
| TypeScript | Type safety |
| Vite | Development and build tooling |
| Tailwind CSS | Styling |
| Framer Motion | Animations and transitions |
| React Router | Application routing |
| Lucide React | Icons |
| html2pdf.js | PDF generation |

## Project Structure

```text
achievo/
├── public/
├── src/
│   ├── components/
│   │   ├── home/
│   │   ├── layout/
│   │   └── resume/
│   │       ├── editor/
│   │       ├── renderer/
│   │       └── shared/
│   ├── config/
│   │   └── templates/
│   ├── data/
│   ├── hooks/
│   ├── pages/
│   ├── types/
│   ├── utils/
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/Syntaxdevv/Achievo.git
   ```

2. Navigate to the project directory:

   ```bash
   cd Achievo
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL provided by Vite in your browser.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build the application for production |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint checks, if configured |

## Resume Templates

Achievo uses a JSON-based template configuration approach. Each template configuration defines the structure and design settings used by the resume renderer.

This approach helps keep template data organized and makes it easier to maintain and expand the available resume designs.

## Resume Sections

Users can build their resumes using editable sections, including:

- Personal Information
- Professional Summary
- Work Experience
- Education
- Skills
- Projects
- Certifications
- Achievements
- Languages
- Volunteer Experience
- Character References

## Export Options

Once the resume is complete, users can export their document in:

- PDF
- Microsoft Word

## License

Permission is hereby granted to use, copy, modify, and distribute this software, provided that the original copyright notice is retained.

