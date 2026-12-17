export const profile = {
  name: "Millat Sarker Himel",
  alternateName: "MD. MILLAT SARKER HIMEL",
  role: "Full-Stack / MERN Stack Developer",
  location: "Rangpur, Bangladesh",
  email: "millatsarkerhimel@example.com",
  phone: "+880 1405-688224",
  portraitUrl: "/images/portrait.jpg",
  resumeUrl: "#",
  githubUrl: "https://github.com/mh-millat",
  linkedinUrl: "",
  instagramUrl: "https://instagram.com/millatsarkerhimel",
  twitterUrl: "",
  stats: [
    { value: "10+", label: "Projects Built" },
    { value: "1+", label: "Years Hands-On Experience" },
    { value: "300+", label: "GitHub Commits" },
    { value: "100%", label: "Responsive & Clean Code" },
  ],
};

export const projects = [
  {
    name: "KINZO",
    slug: "kinzo",
    subtitle: "Men's Streetwear & Footwear E-Commerce",
    description: "A full-stack commerce platform with multi-coupon stacking, COD order lifecycle, owner dashboard, and KinzoBot assistant.",
    problem: "A growing streetwear store needed a branded shopping experience that could handle promotions, COD operations, and owner workflows in one place.",
    solution: "Built a responsive commerce platform with a typed Next.js storefront, coupon engine, order lifecycle, owner dashboard, and assistant experience.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma", "MongoDB"],
    features: ["Multi-coupon stacking", "Complete COD order lifecycle", "Owner and admin dashboard", "KinzoBot shopping assistant"],
    liveUrl: "#",
    githubUrl: "https://github.com/mh-millat/my-business-web",
    imageUrl: "",
  },
  {
    name: "FarmLink",
    slug: "farmlink",
    subtitle: "Agricultural Marketplace & Logistics",
    description: "A multi-role agriculture marketplace for listings, booking, grading, demand bidding, and shared logistics.",
    problem: "Farmers and buyers lacked a clear digital workflow for listings, bulk demand, bookings, quality checks, and shared transport.",
    solution: "Designed role-specific dashboards, voice-first listing tools, crop quality workflows, reverse bidding, and shared truck pooling.",
    technologies: ["Next.js", "Express.js", "Prisma", "MongoDB"],
    features: ["Role-based dashboards", "Bengali voice-to-listing", "AI crop grading", "Reverse bidding and truck pooling"],
    liveUrl: "#",
    githubUrl: "#",
    imageUrl: "",
  },
  {
    name: "RestoFlow",
    slug: "restoflow",
    subtitle: "Multi-Tenant Restaurant Management",
    description: "A restaurant operations monorepo for tenant management, staff workflows, and administrative reporting.",
    problem: "Independent restaurants needed tenant isolation and a consistent operating system for staff, content, and reporting.",
    solution: "Created a monorepo with tenant-aware Next.js applications, a central API, media management, and super-admin controls.",
    technologies: ["Next.js", "Prisma", "MongoDB", "EdgeStore"],
    features: ["Multi-tenant architecture", "Restaurant operations", "Super-admin console", "Tenant content management"],
    liveUrl: "#",
    githubUrl: "#",
    imageUrl: "",
  },
  {
    name: "Career Code",
    slug: "career-code",
    subtitle: "Full-Stack Job Portal",
    description: "A job marketplace with authentication, searchable listings, applications, and applicant management.",
    problem: "Job seekers and recruiters needed a simple, reliable workflow for publishing roles and tracking applications.",
    solution: "Developed a full-stack portal with Firebase authentication, searchable listings, application submissions, and recruiter management.",
    technologies: ["React", "Tailwind CSS", "DaisyUI", "Firebase Auth", "Node.js", "Express.js", "MongoDB"],
    features: ["Authentication", "Job discovery", "Application management", "Recruiter workflows"],
    liveUrl: "#",
    githubUrl: "#",
    imageUrl: "",
  },
];

export const skillGroups = [
  { category: "Frontend", skills: ["HTML5", "CSS3", "Tailwind CSS", "DaisyUI", "JavaScript", "TypeScript", "React", "Next.js"] },
  { category: "Backend & DB", skills: ["Node.js", "Express.js", "MongoDB", "Prisma ORM", "Firebase Auth", "REST APIs"] },
  { category: "Tools & Deployment", skills: ["Git", "GitHub", "Postman", "Cloudinary", "Brevo", "EdgeStore", "Vercel"] },
];

export const experiences = [
  {
    role: "MERN Stack Industrial Training / Internship",
    organization: "Bdcalling Academy",
    location: "Bangladesh",
    startDate: "July 2026",
    endDate: "December 2026",
    description: "Hands-on MERN backend training focused on reliable API development and full-stack engineering.",
    highlights: ["Node.js", "Express.js", "MongoDB", "Prisma ORM", "Postman", "Git", "GitHub"],
  },
  {
    role: "Full-Stack Web Developer",
    organization: "Self-Employed",
    location: "Rangpur, Bangladesh",
    startDate: "2025",
    endDate: "Present",
    description: "Designing API architecture, implementing authentication, modeling databases, building responsive user interfaces, and managing deployments.",
    highlights: ["API Architecture", "Authentication", "Database Modeling", "Responsive UI", "Deployments"],
  },
];

export const education = [
  { title: "Diploma in Engineering (Computer Science & Technology)", institution: "Rangpur Ideal Institute of Technology", period: "Session 2022–23 · Board: BTEB" },
  { title: "Secondary School Certificate (SSC)", institution: "Pirgacha JN Govt. Model High School", period: "Passing Year: 2022 · Board: Dinajpur · Group: Science" },
];
