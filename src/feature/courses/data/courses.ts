export interface Course {
  id: string;
  name: string;
  category: string;
  level: "Beginner" | "Intermediate";
  duration: string;
  schedule: string;
  price: string;
  image: string;
  bannerImage: string;
  summary: string;
  description: string;
  outcome: string;
  highlights: string[];
  requirements: string[];
}

export const courses: Course[] = [
  {
    id: "first-website",
    name: "Build Your First Website with AI",
    category: "Web Development",
    level: "Beginner",
    duration: "6 weeks",
    schedule: "Tuesdays and Thursdays, 7:30 PM WAT",
    price: "NGN 200,000",
    image: "/images/courses/web-development.png",
    bannerImage: "/images/marketing/student-learning.jpg",
    summary:
      "Go from zero to a responsive website you can publish and confidently explain.",
    description:
      "A practical starting point for complete beginners. Learn how the web works, structure pages with HTML, style them with CSS, and use AI carefully to move from an idea to a polished public website.",
    outcome:
      "You will leave with a live portfolio website and a clear foundation for JavaScript and modern frontend development.",
    highlights: [
      "Understand how browsers, websites, and deployment fit together",
      "Write clean HTML and responsive CSS layouts",
      "Use AI to draft, inspect, and improve frontend code",
      "Publish a finished portfolio to a real public URL",
    ],
    requirements: [
      "No previous coding experience",
      "A laptop with a reliable internet connection",
    ],
  },
  {
    id: "react-apps",
    name: "Build React Apps with AI",
    category: "Frontend Engineering",
    level: "Intermediate",
    duration: "14 weeks",
    schedule: "Tuesdays and Thursdays, 7:30 PM WAT",
    price: "NGN 450,000",
    image: "/images/courses/ai-development.png",
    bannerImage: "/images/marketing/community-learning.jpg",
    summary:
      "Build complete React applications with real APIs, routing, and production habits.",
    description:
      "Move beyond isolated components and learn to build complete frontend products. You will work with state, APIs, routing, error states, and AI-assisted workflows while learning to verify every important decision.",
    outcome:
      "You will ship a deployable task-management product that is strong enough to discuss in a technical interview.",
    highlights: [
      "Master components, props, state, and React's rendering model",
      "Connect interfaces to REST APIs with resilient loading states",
      "Build multi-page experiences with protected routes",
      "Test, review, and deploy a complete React product",
    ],
    requirements: [
      "Working knowledge of HTML, CSS, and JavaScript",
      "Comfort with functions, arrays, and browser developer tools",
    ],
  },
  {
    id: "python-foundations",
    name: "Code Python with AI",
    category: "Backend Development",
    level: "Beginner",
    duration: "6 weeks",
    schedule: "Saturdays and Sundays, 7:30 PM WAT",
    price: "NGN 250,000",
    image: "/images/courses/backend-development.png",
    bannerImage: "/images/marketing/tutor-guidance.jpg",
    summary:
      "Learn programming fundamentals by writing useful Python programs from week one.",
    description:
      "A calm, structured introduction to programming through Python. Live sessions help you understand the logic behind the code while AI gives you a faster way to experiment, debug, and ask better questions.",
    outcome:
      "You will build a grade calculator and contact-book application, with the confidence to continue into backend APIs or data work.",
    highlights: [
      "Work confidently with variables, data types, and operators",
      "Solve problems with conditionals, loops, and functions",
      "Organize real data using lists and dictionaries",
      "Debug AI-generated code instead of accepting it blindly",
    ],
    requirements: [
      "No previous programming experience",
      "A laptop with a reliable internet connection",
    ],
  },
  {
    id: "fullstack-products",
    name: "Build Fullstack Products with AI",
    category: "Fullstack Development",
    level: "Intermediate",
    duration: "24 weeks",
    schedule: "Mondays and Wednesdays, 7:00 PM WAT",
    price: "NGN 550,000",
    image: "/images/courses/fullstack-development.png",
    bannerImage: "/images/marketing/community-learning.jpg",
    summary:
      "Create and deploy a complete product with React, FastAPI, PostgreSQL, and Docker.",
    description:
      "Follow a product from first screen to production infrastructure. This guided path connects frontend engineering, backend APIs, databases, authentication, payments, tests, and deployment in one coherent build.",
    outcome:
      "You will own a production-ready fullstack application and understand how each layer supports the user experience.",
    highlights: [
      "Design a React frontend around real user workflows",
      "Build and secure a FastAPI and PostgreSQL backend",
      "Add authentication, uploads, background tasks, and payments",
      "Test, containerize, and deploy the complete system",
    ],
    requirements: [
      "Comfort with basic JavaScript or Python",
      "Enough weekly time for live sessions and a substantial project",
    ],
  },
];

export function getCourseById(id: string | undefined) {
  return courses.find((course) => course.id === id);
}
