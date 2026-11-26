export const navItems = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export const stats = [
  { label: "Projects", value: "15+" },
  { label: "Technologies", value: "17+" },
  { label: "Years Learning", value: "4+" },
];

export const education = [
  {
    degree: "B.Sc.",
    institute: "National Institute of Science and Technology (NIST)",
    major: "Computer Science & Engineering",
    year: "2023",
  },
  {
    degree: "H.S.C",
    institute: "Govt. Science College",
    major: "Science",
    year: "2018",
  },
  {
    degree: "S.S.C",
    institute: "Bagbari High School",
    major: "Science",
    year: "2016",
  },
];

export const skillCategories = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML", level: 95 },
      { name: "CSS", level: 90 },
      { name: "JavaScript", level: 88 },
      { name: "React.js", level: 85 },
      { name: "Tailwind CSS", level: 92 },
      { name: "Bootstrap", level: 85 },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", level: 80 },
      { name: "Express.js", level: 78 },
      { name: "MongoDB", level: 75 },
      { name: "MySQL", level: 70 },
      { name: "Firebase", level: 82 },
    ],
  },
  {
    title: "Tools & Others",
    skills: [
      { name: "Git & GitHub", level: 88 },
      { name: "Redux", level: 75 },
      { name: "Netlify", level: 90 },
      { name: "Vercel", level: 88 },
      { name: "C / C++", level: 72 },
    ],
  },
];

export const projects = [
  {
    title: "CSE Question Bank",
    description:
      "Full-stack app for National University CSE students. Filter previous-year papers by semester, exam year, and course code, then read or download the set and study worked solutions. Sign in to open courses and save bookmarks.",
    link: "https://csequestionbank.com/",
    category: "Full Stack",
    tech: ["React", "Vite", "Tailwind", "Express"],
  },
  {
    title: "Shikhoni",
    description:
      "Learning platform with separate dashboards for students, tutors, and parents. Students find tutors and sit mock exams, tutors run batches, homework, and fees, and parents track attendance, results, and payments.",
    link: "https://www.shikhoni.com/",
    category: "Full Stack",
    tech: ["Next.js", "Tailwind", "Node.js", "Express"],
  },
  {
    title: "Portfolio Website",
    description:
      "Modern, responsive portfolio built with React and Tailwind CSS showcasing projects and skills.",
    link: "https://sumon-mia.netlify.app/",
    category: "Web App",
    tech: ["React", "Tailwind", "Vite"],
  },
  {
    title: "Shikhoni Exam Builder",
    description:
      "Bangla exam-paper builder for creative, multiple-choice, and written questions in one preview. Math renders with MathJax, and the finished paper downloads as a PDF.",
    link: "https://shikhoni-cq-template.vercel.app/",
    category: "Web App",
    tech: ["HTML", "JavaScript", "MathJax", "jsPDF"],
  },
  {
    title: "Shikhoni MCQ Template",
    description:
      "MCQ sheet builder with class, subject, and chapter fields. Questions render with MathJax, and the sheet downloads as an image.",
    link: "https://shikhoni-mcq-template.vercel.app/",
    category: "Web App",
    tech: ["HTML", "JavaScript", "MathJax"],
  },
  {
    title: "Premium Calculator",
    description:
      "Calculator with percent, clear, and backspace, plus keyboard input for digits and operators.",
    link: "https://premium-calculator-two.vercel.app/",
    category: "Web App",
    tech: ["HTML", "CSS", "JavaScript"],
  },
  {
    title: "FASCO",
    description:
      "Fashion shop with a product catalog, cart, wishlist, and sign-in. The React storefront talks to an Express API, and the cart stays in the browser.",
    link: "https://fasco-xi.vercel.app/",
    category: "Full Stack",
    tech: ["React", "Vite", "Tailwind", "Express"],
  },
  {
    title: "Marriage Biodata",
    description:
      "Bangla and English marriage biodata form with a live preview. The photo stays in the browser, and the sheet downloads as PNG or PDF, or prints directly.",
    link: "https://sumon7862.github.io/MarriageBiodata/",
    category: "Web App",
    tech: ["HTML", "Tailwind", "JavaScript", "jsPDF"],
  },
  {
    title: "Bikri Plus",
    description:
      "Storefront with shop, product details, cart, and wishlist. Products load from DummyJSON, the cart stays in the browser, and the UI switches between English and Bangla.",
    link: "https://bikriplus.netlify.app/",
    category: "Web App",
    tech: ["React", "Redux", "Tailwind", "Axios"],
  },
  {
    title: "To-Do List",
    description:
      "Task list with recent tasks and overdue markers. Tasks are stored with Firebase, and an empty list shows a clear no-tasks state.",
    link: "https://todo7862.netlify.app/",
    category: "Web App",
    tech: ["React", "Vite", "Tailwind", "Firebase"],
  },
];

export const contacts = [
  {
    name: "WhatsApp",
    href: "https://wa.me/01937952527",
    color: "from-green-500 to-emerald-600",
  },
  {
    name: "GitHub",
    href: "https://github.com/Sumon7862",
    color: "from-slate-700 to-slate-900",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/sumon78/",
    color: "from-blue-500 to-indigo-600",
  },
];
