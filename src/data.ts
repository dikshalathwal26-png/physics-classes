import { Course, Testimonial } from './types';

export const COURSES: Course[] = [
  {
    id: "course-12-boards",
    name: "Elite Board Masterclass (Class 12)",
    target: "Class 12 (CBSE / HBSE Boards)",
    duration: "Full Year Course",
    description: "Rigorous curriculum focused on securing 95%+ in Board Exams with deep analytical foundations for competitive exams.",
    features: [
      "NCERT concept-line explanation clinics",
      "Chapter-wise derivations workbook",
      "Past 15 years solved board question papers",
      "30+ Full syllabus mock rehearsal tests"
    ]
  },
  {
    id: "course-11-foundation",
    name: "Newtonian Accelerator (Class 11)",
    target: "Class 11 (Strong Base Prep)",
    duration: "Full Year Course",
    description: "Transitions students from Class 10 science to high-level complex Class 11 Mechanics and Wave physics smoothly.",
    features: [
      "Step-by-step vector algebra workshops",
      "Physical visualization of challenging rotational dynamics",
      "Comprehensive error analysis exercises",
      "Weekly diagnostic progress reports"
    ]
  },
  {
    id: "course-jee-ultimate",
    name: "JEE Main & Advanced Crack-Force",
    target: "IIT-JEE Aspirants (Class 11, 12, Droppers)",
    duration: "1 or 2 Years Integration",
    description: "High-voltage conceptual lectures, rigorous multi-concept questions, and advanced problem-solving methodologies.",
    features: [
      "Hcv, Irodov & Pathfinders level question sets",
      "Intense dimensional & graphical shortcuts",
      "Monthly national-level benchmark test pattern",
      "Ma'am's specialized personal guidance clinics"
    ]
  },
  {
    id: "course-neet-physics",
    name: "NEET Physics Score Booster",
    target: "Medical Aspirants",
    duration: "1 or 2 Years Integration",
    description: "Highly structured pedagogy targeting 170+ marks in NEET physics through mental calculation tactics, formula mastery, and rapid pacing.",
    features: [
      "Zero-math-fear basic mathematical physics tools",
      "High density assertion-reasoning drill cards",
      "30-second formula retrieval techniques",
      "Errors & approximations special workspace"
    ]
  },
  {
    id: "course-olympiads",
    name: "Junior Kepler Foundation (9th-10th)",
    target: "Class 9 & 10 Students",
    duration: "Full Year Course",
    description: "Prepares young talents for NSEP, NTSE, and Olympiads while solidifying their high school concept milestones.",
    features: [
      "Advance electrostatics & mechanics conceptual teasers",
      "Analytical thinking and logic expansion",
      "Mental skill building simulations",
      "Introductory lab visual demonstration sessions"
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Lokesh Lathwal",
    achievement: "IIT Kharagpur, JEE Advanced",
    quote: "Shruti Ma'am makes complex mechanics look like a walk in the park. Her simplified vector approach completely eliminated my fear of Rotational Dynamics. Joining her classes in Gohana was the best decision of my prep!",
    year: "Batch of 2024",
    score: "99.2%ile Physics"
  },
  {
    id: "test-2",
    name: "Diksha Malik",
    achievement: "PGIMS Rohtak, NEET-UG",
    quote: "Being a biology student, physics was my biggest nightmare. Shruti Ma'am taught me basic math integration from absolute scratch. Her daily micro-assignments got me 172/180 in NEET Physics!",
    year: "Batch of 2025",
    score: "172/180 Marks"
  },
  {
    id: "test-3",
    name: "Rohan Dahiya",
    achievement: "Haryana Board Merit Rank 14",
    quote: "The derivation workbooks provided at Shruti Physics Classes are gold mines. Writing every step with logical rigor helped me score perfect 98/100 in Physics board exam while preparing for main competitive tasks.",
    year: "Batch of 2025",
    score: "98% in CBSE Boards"
  },
  {
    id: "test-4",
    name: "Riya Sindhu",
    achievement: "JEE Main Rank holder",
    quote: "The personalized doubt clinics with Shruti Ma'am solved all my conceptual loopholes. Unlike massive commercial institutes, every student here gets individual micro-mentorship.",
    year: "Batch of 2024",
    score: "98.8%ile Physics"
  }
];
