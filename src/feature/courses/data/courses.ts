export interface Course {
  id: string;
  track: "Software Development" | "DevOps & Cloud Native";
  name: string;
  category: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  duration: string;
  schedule: string;
  price: {
    standard: number;
    discounted: number;
  };
  image: string;
  cardImage?: string;
  bannerImage: string;
  summary: string;
  description: string;
  outcome: string;
  highlights: string[];
  requirements: string[];
  credential?: string;
}

export const courses: Course[] = [
  {
    id: "first-website",
    track: "Software Development",
    name: "Build Your First Website with AI",
    category: "Web Development",
    level: "Beginner",
    duration: "6 weeks",
    schedule: "Tuesdays and Thursdays, 7:30 PM WAT",
    price: {
      standard: 300_000,
      discounted: 200_000,
    },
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
    track: "Software Development",
    name: "Build React Apps with AI",
    category: "Frontend Engineering",
    level: "Intermediate",
    duration: "14 weeks",
    schedule: "Tuesdays and Thursdays, 7:30 PM WAT",
    price: {
      standard: 600_000,
      discounted: 450_000,
    },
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
    track: "Software Development",
    name: "Code Python with AI",
    category: "Backend Development",
    level: "Beginner",
    duration: "6 weeks",
    schedule: "Saturdays and Sundays, 7:30 PM WAT",
    price: {
      standard: 350_000,
      discounted: 250_000,
    },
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
    track: "Software Development",
    name: "Build Fullstack Products with AI",
    category: "Fullstack Development",
    level: "Intermediate",
    duration: "24 weeks",
    schedule: "Mondays and Wednesdays, 7:00 PM WAT",
    price: {
      standard: 850_000,
      discounted: 550_000,
    },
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
  {
    id: "devops-foundations",
    track: "DevOps & Cloud Native",
    name: "DevOps Foundations: Linux, Git, Networking & AWS",
    category: "DevOps Foundations",
    level: "Beginner",
    duration: "10 weeks",
    schedule: "Fridays and Sundays, 7:30 PM WAT",
    price: {
      standard: 450_000,
      discounted: 300_000,
    },
    image: "/images/courses/cloud-technology.png",
    cardImage: "/images/courses/devops-learning.png",
    bannerImage: "/images/marketing/tutor-guidance.jpg",
    summary:
      "Build the Linux, Git, networking, and AWS foundation Kubernetes actually requires.",
    description:
      "A beginner-first DevOps path for learners who should not jump straight into Kubernetes. You will understand how networks behave, work comfortably in Linux, use Git as an operational tool, and learn the AWS building blocks behind modern delivery platforms.",
    outcome:
      "You will be able to operate a Linux environment, trace how traffic reaches an application, work safely through Git, and explain the AWS services used by a basic production system.",
    highlights: [
      "Use Git and GitHub confidently for branches, reviews, and team workflows",
      "Understand IP addressing, DNS, ports, HTTP/S, load balancing, and firewalls",
      "Operate Linux files, permissions, processes, packages, services, and SSH",
      "Work with AWS compute, storage, networking, IAM, and shared responsibility",
      "Troubleshoot logs, services, and connectivity before reaching for Kubernetes",
    ],
    requirements: [
      "No previous DevOps experience is required",
      "A laptop with a reliable internet connection",
    ],
  },
  {
    id: "docker-containers",
    track: "DevOps & Cloud Native",
    name: "Docker & Container Delivery",
    category: "Cloud Native Engineering",
    level: "Intermediate",
    duration: "8 weeks",
    schedule: "Fridays and Sundays, 7:30 PM WAT",
    price: {
      standard: 550_000,
      discounted: 400_000,
    },
    image: "/images/courses/backend-development.png",
    bannerImage: "/images/marketing/student-learning.jpg",
    summary:
      "Package applications into secure, repeatable containers ready for CI and Kubernetes.",
    description:
      "Learn the container tooling professional teams adopt before Kubernetes. Build efficient images, run multi-service environments, manage registries, and understand container networking well enough to diagnose delivery failures instead of guessing.",
    outcome:
      "You will containerize a full application, publish versioned images, and create a repeatable Docker Compose environment ready for automated delivery.",
    highlights: [
      "Explain containers, images, registries, and runtimes from first principles",
      "Write production-ready multi-stage Dockerfiles with effective caching",
      "Run multi-service systems with Compose, volumes, and container networks",
      "Version, scan, and publish images through a secure registry workflow",
      "Add health checks, logs, and automated image builds with GitHub Actions",
    ],
    requirements: [
      "Comfort with Linux, networking, and the command line",
      "Basic exposure to any web application stack",
    ],
  },
  {
    id: "kubernetes-helm",
    track: "DevOps & Cloud Native",
    name: "Kubernetes & Helm with a Kubestronaut",
    category: "Kubernetes",
    level: "Advanced",
    duration: "10 weeks",
    schedule: "Fridays and Sundays, 7:30 PM WAT",
    price: {
      standard: 750_000,
      discounted: 550_000,
    },
    image: "/images/courses/cloud-technology.png",
    cardImage: "/images/courses/platform-observability.png",
    bannerImage: "/images/marketing/community-learning.jpg",
    summary:
      "Operate real Kubernetes workloads, package releases with Helm, and understand EKS tradeoffs.",
    description:
      "A practical cloud-native course taught by a Kubestronaut. You will move from Kubernetes architecture to real workloads, ingress, configuration, storage, access control, release management, observability, and managed AWS clusters.",
    outcome:
      "You will deploy and operate a production-shaped application platform, package it with Helm, troubleshoot failures, and explain the decisions behind the cluster design.",
    highlights: [
      "Understand the control plane, nodes, workloads, services, and ingress",
      "Manage configuration, secrets, namespaces, RBAC, storage, and probes",
      "Package applications with Helm charts, values, releases, and rollbacks",
      "Scale workloads and troubleshoot pods using logs, events, and metrics",
      "Compare local clusters with AWS EKS and understand cost and complexity",
    ],
    requirements: [
      "Solid Linux and networking fundamentals",
      "Hands-on Docker experience and comfort reading YAML",
    ],
    credential: "Taught by a Kubestronaut",
  },
  {
    id: "cicd-gitops",
    track: "DevOps & Cloud Native",
    name: "CI/CD & GitOps: GitHub Actions + Argo CD",
    category: "Platform Delivery",
    level: "Advanced",
    duration: "10 weeks",
    schedule: "Fridays and Sundays, 7:30 PM WAT",
    price: {
      standard: 650_000,
      discounted: 500_000,
    },
    image: "/images/courses/ai-development.png",
    bannerImage: "/images/marketing/community-learning.jpg",
    summary:
      "Build a delivery system from pull-request checks to Argo CD deployments on Kubernetes.",
    description:
      "Learn the difference between continuous integration, continuous delivery, and continuous deployment by building the complete workflow. GitHub Actions validates and packages the application; Argo CD reconciles the desired state into Kubernetes through a reviewable GitOps process.",
    outcome:
      "You will ship a working pipeline that tests code, builds and publishes images, promotes Helm configuration, deploys through Argo CD, and supports safe rollback.",
    highlights: [
      "Design Git and GitHub workflows with protected branches and useful reviews",
      "Run linting, tests, builds, security checks, and image publishing in GitHub Actions",
      "Manage environment configuration and secrets without leaking credentials",
      "Deploy Helm releases through Argo CD using a GitOps repository structure",
      "Implement promotion, approval, health checks, observability, and rollback",
    ],
    requirements: [
      "Working knowledge of Git, Docker, and Kubernetes fundamentals",
      "Comfort reading YAML and troubleshooting command-line workflows",
    ],
    credential: "Kubestronaut-led cloud native delivery",
  },
];

export function getCourseById(id: string | undefined) {
  return courses.find((course) => course.id === id);
}
