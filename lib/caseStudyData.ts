// lib/caseStudyData.ts

import {
  BarChart,
  Calendar,
  Palette,
  LayoutGrid,
  Settings,
  Server,
  Cloud,
  Layers,
  Map,
  Database,
  Wifi,
  Cpu,
  ShoppingCart,
  TerminalSquare,
  Award,
  UserX,
  ShieldAlert,
  TrendingUp,
  Users,
  CheckCircle,
  FileText,
  Key,
  Repeat,
  Zap,
  BrainCircuit,
  Scaling,
} from "lucide-react";

// --- PROJECTS ARRAY FOR THE MAIN PORTFOLIO PAGE ---
// This data is for the main grid view of your portfolio.
export const projects = [
  {
    id: "treetrace",
    title: "Tree Trace: Advanced Geo-Data Collection for Environmental Studies",
    category: "Environmental Tech",
    industry: "Environmental Science",
    expertise: [
      "Cloud App Development",
      "Data Visualization",
      "GIS Integration",
      "Supabase Development",
    ],
    image: "/treetraceintro.png",
  },
  {
    id: "carepulse",
    title: "Carepulse: A Next-Generation Web App for Healthcare Management",
    category: "Healthcare",
    industry: "Healthcare / Technology",
    expertise: [
      "UI/UX Design",
      "Web App Development",
      "Cloud Architecture",
      "Data Security",
    ],
    image: "/carepulseintro.png",
  },
  {
    id: "rysunenergy",
    title:
      "RysunEnergy: Powering the Future with a Dynamic WordPress Solar Platform",
    category: "Energy",
    industry: "Renewable Energy",
    expertise: [
      "Web Design",
      "CMS Development",
      "PHP Development",
      "Client Portal",
    ],
    image: "/rysun.png",
  },
  {
    id: "deark",
    title: "Deark: A Digital Showcase for Construction and Architecture",
    category: "Construction",
    industry: "Construction / Architecture",
    expertise: [
      "Web Development",
      "UI/UX Design",
      "CMS Integration",
      "Portfolio Management",
    ],
    image: "/dearkintro.png",
  },
  {
    id: "cohesive-api",
    title: "Cohesive: End-to-End API for a Premier Consulting Firm",
    category: "Fintech / API",
    industry: "Financial Technology",
    expertise: [
      "API Development",
      "Backend Architecture",
      "Data Integration",
      "Security Implementation",
    ],
    image: "/cohesiveintro.png",
  },
  {
    id: "summarize-ai",
    title: "ShortSummaryAI: Private AI Text Summarization Backend",
    category: "AI / SaaS",
    industry: "Artificial Intelligence",
    expertise: [
      "AI/ML Development",
      "Natural Language Processing",
      "Backend Development",
      "API Design",
    ],
    image: "/summarizeintro.png",
  },
];

// --- DETAILED CASE STUDIES DATA ---
// This object holds all the detailed information for each case study page.
export const caseStudies = {
  treetrace: {
    title: "Tree Trace: Advanced Geo-Data Collection for Environmental Studies",
    industry: "Environmental Science / GIS",
    heroImage: "/treetraceintro.png",
    tagline: "Empowering Field Researchers with Precision and Real-time Data",
    services: [
      "Custom Full-Stack Development",
      "Cloud & Database Architecture",
      "GIS Integration",
      "Role-Based Access Control",
    ],
    description:
      "Built for industry leaders Hindalco and JB Water Group, Tree Trace is a cutting-edge, secure cloud application designed for advanced data collection and geographic study of plants and trees. We developed a robust platform featuring an intuitive, interactive map and a centralized dashboard, enabling field researchers to efficiently manage, view, and analyze complex environmental data.",
    objectivesIntro:
      "The core objective was to develop a mobile-first web application that allowed field researchers to accurately and securely collect and sync complex geospatial and environmental data in real-time, replacing manual and often error-prone processes.",
    objectives: [
      {
        icon: Cloud,
        title: "Secure User Authentication",
        description:
          "Implement a robust, role-based login system with differentiated user permissions to ensure safe and controlled access to data and functionalities.",
      },
      {
        icon: Map,
        title: "Intuitive Tree Management",
        description:
          "Create an intuitive dashboard and forms for adding, viewing, editing, and deleting tree records, including an interactive map for location tagging.",
      },
      {
        icon: Database,
        title: "Advanced Search & Filtering",
        description:
          "Develop a powerful search feature that allows efficient navigation and precise data retrieval by common name, scientific name, location, and key attributes.",
      },
    ],
    challengesIntro:
      "The primary challenge was to handle complex, structured data efficiently while designing a simple, reliable, and user-friendly interface that could be used in challenging outdoor field conditions.",
    challenges: [
      {
        icon: Server,
        title: "Complex Data Structuring",
        description:
          "Integrating additional attributes like carbon absorption, landmark, and biological conditions into the database and application for advanced search and analysis.",
      },
      {
        icon: Settings,
        title: "Intuitive Field-Use UI",
        description:
          "Designing an interface that is not only visually appealing but also fast and easy to use on a mobile device for data entry in a field environment.",
      },
      {
        icon: Layers,
        title: "Robust Authentication & Permissions",
        description:
          "Implementing a comprehensive Role-Based Access Control (RBAC) system to manage user accounts and assign different permissions for data management.",
      },
    ],
    resultsIntro:
      "Tree Trace revolutionized the clients' field research capabilities, leading to higher data accuracy and unprecedented operational visibility.",
    results: [
      {
        icon: Zap,
        title: "Enhanced User Workflow",
        description:
          "The streamlined UI and advanced search capabilities drastically improved the efficiency and productivity of field researchers.",
      },
      {
        icon: Map,
        title: "Real-time Project Tracking",
        description:
          "Management could now monitor the progress of field teams and visualize collected data on a live map.",
      },
      {
        icon: CheckCircle,
        title: "Foundation for Future Growth",
        description:
          "The application was built with future upgrades in mind, such as API integrations for bulk data imports, carbon tracking, and advanced AI features for tree identification and data generation.",
      },
    ],
    conclusion:
      "The Tree Trace application is a prime example of our ability to build high-impact custom solutions that solve critical business challenges. By focusing on a secure, user-friendly, and scalable platform, we delivered a powerful tool that not only met the clients' needs but also provides a solid foundation for their future digital initiatives.",
    language: "Next.js / Supabase / Vercel / Mapbox / TypeScript",
    timescale: "10 Weeks",
    system: "Next.js",
    images: ["/treetrace-deep.png", "/treetrace-main.png", "/treetrace.png"],
  },
  carepulse: {
    title: "Carepulse: A Next-Generation Web App for Healthcare Management",
    industry: "Healthcare / Technology",
    heroImage: "/carepulseintro.png",
    tagline: "Streamlining Healthcare Operations with a Secure SaaS Platform",
    services: [
      "Full-Stack SaaS Development",
      "Cloud & Database Architecture",
      "UI/UX Design",
      "Data Security",
    ],
    description:
      "Carepulse is a secure and intuitive SaaS platform built for independent doctors and small clinics. We developed a next-generation web application to streamline patient management, appointment booking, and records, accessible via a Progressive Web App (PWA) for a mobile-native experience. The core focus was on user privacy and advanced security to ensure data protection and confidentiality.",
    objectivesIntro:
      "The primary goal was to create a flexible and user-friendly platform that would make a doctor's availability more accessible, allowing patients to easily book, track, and manage appointments via a web app.",
    objectives: [
      {
        icon: Calendar,
        title: "Flexible Appointment Management",
        description:
          "To allow independent doctors to manage their availability and for patients to book, track, and receive notifications for appointments seamlessly through a web application.",
      },
      {
        icon: ShieldAlert,
        title: "Advanced Data Security",
        description:
          "To implement robust authentication and security protocols to ensure user data protection and confidentiality, meeting strict privacy standards.",
      },
      {
        icon: Cloud,
        title: "Scalable Cloud Architecture",
        description:
          "To design and deploy a scalable cloud infrastructure to handle a growing user base, using AWS services for compute, storage, and notifications.",
      },
    ],
    challengesIntro:
      "The main challenge was to balance a feature-rich platform with a simple, secure user experience. We had to ensure data integrity and confidentiality while providing an intuitive interface for both doctors and patients.",
    challenges: [
      {
        icon: UserX,
        title: "Intuitive UI for Diverse Users",
        description:
          "Designing an interface that is intuitive for both healthcare professionals and patients, who have different needs and levels of technical comfort.",
      },
      {
        icon: Layers,
        title: "Complex Notification Integration",
        description:
          "Integrating multiple notification services, including AWS Simple Email Service (SES) for email and Amazon SNS for mobile push notifications, to ensure timely updates for all users.",
      },
      {
        icon: Database,
        title: "Data Confidentiality & Integrity",
        description:
          "Architecting a secure database schema and access control system to protect sensitive patient information while maintaining data integrity.",
      },
    ],
    resultsIntro:
      "Carepulse has become a trusted platform for independent doctors, leading to improved operational efficiency and a better patient experience.",
    results: [
      {
        icon: TrendingUp,
        title: "Enhanced Accessibility",
        description:
          "The PWA functionality provided a mobile-native feel, making doctor availability and booking more accessible and convenient for patients.",
      },
      {
        icon: CheckCircle,
        title: "Secure & Reliable Platform",
        description:
          "The robust AWS infrastructure and security protocols ensured a reliable platform that met the highest standards of data protection.",
      },
      {
        icon: Users,
        title: "Improved Workflow Management",
        description:
          "The centralized booking and tracking system streamlined the doctor's workflow, freeing up time to focus on patient care.",
      },
    ],
    conclusion:
      "Carepulse is a testament to our ability to deliver a scalable, secure, and user-friendly SaaS platform for the healthcare industry. By focusing on the core needs of independent doctors and patients, we built a solution that simplifies operations and provides a foundation for future growth.",
    language: "Next.js / TypeScript / PostgreSQL / Tailwind CSS / Vercel",
    timescale: "10 Weeks",
    system: "Next.js",
    images: [
      "/carepulsesuccess.png",
      "/carepulse-form.png",
      "/carepulseappoint.png",
    ],
  },
  rysunenergy: {
    title:
      "RysunEnergy: Powering the Future with a Dynamic WordPress Solar Platform",
    industry: "Renewable Energy",
    heroImage: "/rysun.png",
    tagline: "Energizing a Brand for the Renewable Revolution",
    services: [
      "Web Design",
      "Custom CMS Development",
      "SEO Optimization",
      "High-Level Accessibility",
    ],
    description:
      "For RysunEnergy, a leading solar company, we developed a powerful, high-performance WordPress website with custom-built features. The business needed an optimized web presence that would serve as the industry standard, providing an excellent user experience even on lower-level mobile devices to maximize leads and sales.",
    objectivesIntro:
      "Our main objective was to transform RysunEnergy's outdated web presence into a powerful lead generation tool and an informative hub for renewable energy solutions, optimized for all devices.",
    objectives: [
      {
        icon: BarChart,
        title: "Increase Online Leads & Sales",
        description:
          "Develop clear user pathways and implement SEO optimization and analytics for reporting to significantly boost qualified lead generation.",
      },
      {
        icon: LayoutGrid,
        title: "Showcase Project Portfolio",
        description:
          "Design a visually rich and easily updatable portfolio to showcase the quality and scope of their solar installation projects.",
      },
      {
        icon: Settings,
        title: "Optimized for Accessibility",
        description:
          "Create a modern, responsive website that loads quickly and provides a seamless user experience on lower-level mobile devices.",
      },
    ],
    challengesIntro:
      "The existing website was not mobile-friendly, difficult for the marketing team to update, and failed to represent the company's innovative brand identity.",
    challenges: [
      {
        icon: Palette,
        title: "Outdated Brand Representation",
        description:
          "The old design did not reflect RysunEnergy's position as a modern leader in the solar industry.",
      },
      {
        icon: Settings,
        title: "Poor Mobile Experience",
        description:
          "With a majority of users on mobile, the lack of a responsive design was severely limiting engagement and lead capture.",
      },
      {
        icon: Settings,
        title: "Difficult Content Management",
        description:
          "The previous system was cumbersome, preventing the team from quickly adding new projects, blog posts, and testimonials.",
      },
    ],
    resultsIntro:
      "The new WordPress platform revitalized RysunEnergy's digital presence, delivering substantial growth in customer engagement and business leads.",
    results: [
      {
        icon: TrendingUp,
        title: "70% Increase in Leads",
        description:
          "The redesigned user funnels and clear CTAs resulted in a major uptick in qualified inquiries within the first quarter.",
      },
      {
        icon: Users,
        title: "50% Higher Engagement",
        description:
          "Improved site speed, mobile experience, and engaging content led to longer session durations and lower bounce rates.",
      },
      {
        icon: CheckCircle,
        title: "Empowered Marketing Team",
        description:
          "The intuitive WordPress backend allowed the client's team to manage all content independently, reducing reliance on developers.",
      },
    ],
    conclusion:
      "The RysunEnergy project demonstrates our capability to deliver high-impact, custom WordPress solutions that not only look great but also drive tangible business results. The new site is a scalable asset that will support their growth for years to come.",
    language: "WordPress / PHP / CodeIgniter / MySQL / JavaScript",
    timescale: "8 Weeks",
    system: "WordPress",
    images: ["/rysun-2.png", "/rysun-blog.png", "/rysun-solutions.png"],
  },
  deark: {
    title: "Deark: A Digital Showcase for Construction and Architecture",
    industry: "Construction / Architecture",
    heroImage: "/dearkintro.png",
    tagline: "Crafting a Digital Foundation for Architectural Excellence",
    services: [
      "Web Development",
      "UI/UX Design",
      "CMS Integration",
      "Portfolio Management",
    ],
    description:
      "For Deark, we designed and developed a bespoke WordPress site that serves as a stunning digital portfolio for building developers and architects, emphasizing visual storytelling and project details. Built with Elementor, the site features a sleek, high-end design optimized for all devices.",
    objectivesIntro:
      "The goal was to craft an elegant, high-end digital portfolio that would attract premium clients by effectively showcasing Deark's architectural and construction projects, while being easily manageable by their team.",
    objectives: [
      {
        icon: Award,
        title: "Establish a Premium Brand Image",
        description:
          "Design a sophisticated, minimalist website that reflects the high quality and aesthetic of their architectural work.",
      },
      {
        icon: LayoutGrid,
        title: "Create Detailed Project Pages",
        description:
          "Develop flexible and visually compelling templates for showcasing projects with high-resolution imagery, blueprints, and descriptions.",
      },
      {
        icon: Users,
        title: "Empower Brand & Marketing",
        description:
          "Implement seamless social media integrations and analytics to enhance their brand presence and track engagement.",
      },
    ],
    challengesIntro:
      "The primary challenge was balancing the need for high-resolution, full-screen imagery with the necessity for fast page load times and a smooth user experience.",
    challenges: [
      {
        icon: Server,
        title: "High-Resolution Image Performance",
        description:
          "Optimizing a large library of architectural photographs and renders for web without sacrificing visual quality.",
      },
      {
        icon: Palette,
        title: "Unique Project Layouts",
        description:
          "Creating a CMS structure that was flexible enough to accommodate the unique storytelling needs of each individual project.",
      },
      {
        icon: ShieldAlert,
        title: "Reflecting Brand Prestige",
        description:
          "The design and user interaction had to feel premium and exclusive to align with the company's target clientele.",
      },
    ],
    resultsIntro:
      "The new portfolio website successfully positioned Deark as a premier firm in the architecture and construction industry, becoming a key business development tool.",
    results: [
      {
        icon: Users,
        title: "Attraction of High-Value Clients",
        description:
          "Shortly after launch, the website was instrumental in securing two major contracts with premium clients.",
      },
      {
        icon: TrendingUp,
        title: "90% Faster Page Load Times",
        description:
          "Advanced image optimization and a lightweight theme resulted in a vastly improved performance and user experience.",
      },
      {
        icon: CheckCircle,
        title: "Positive Industry Recognition",
        description:
          "The website received praise for its design and usability, enhancing Deark's brand reputation among peers.",
      },
    ],
    conclusion:
      "The Deark project showcases our expertise in building bespoke WordPress sites that are both beautiful and high-performing. The platform serves as a powerful digital extension of their brand, effectively communicating their value to a discerning audience.",
    language: "WordPress / Elementor / PHP / CodeIgniter / MySQL / jQuery",
    timescale: "2 Weeks",
    system: "WordPress",
    images: ["/deark-about.png", "/deark-loc.png", "/deark.png"],
  },
  "cohesive-api": {
    title: "Cohesive: End-to-End API for a Premier Consulting Firm",
    industry: "Fintech / API",
    heroImage: "/cohesiveintro.png",
    tagline: "Engineering the Backbone of Financial Consulting",
    services: [
      "API Development",
      "Cloud Integration",
      "Database Architecture",
      "Business Intelligence",
    ],
    description:
      "We engineered a comprehensive, end-to-end API for Cohesive, a leading accounting consultation firm. This internal API powers advanced bookings, secure authentication, and automated invoicing, integrating seamlessly with their cloud infrastructure. The core purpose was to provide a streamlined API for their internal software to access and manage key business operations, leading to a significant increase in productivity and reduced costs.",
    objectivesIntro:
      "The primary objective was to centralize and automate Cohesive's core business operations through a secure and scalable internal API that would be used by their client-facing applications.",
    objectives: [
      {
        icon: Key,
        title: "Secure Authentication",
        description:
          "Implement a robust authentication and authorization system to protect sensitive financial data and control access to internal resources, ensuring the API is privately owned and secure.",
      },
      {
        icon: Calendar,
        title: "Automated Booking System",
        description:
          "Develop API endpoints to manage client consultations, scheduling, and consultant availability automatically.",
      },
      {
        icon: FileText,
        title: "Automated Invoice & Report Generation",
        description:
          "Integrate with reporting services and their front-end to generate invoices and financial reports automatically, reducing manual effort.",
      },
    ],
    challengesIntro:
      "The main challenge was to securely integrate multiple services and data sources into a single, reliable API while ensuring high performance and a secure user data environment.",
    challenges: [
      {
        icon: Cloud,
        title: "Complex Cloud Integration",
        description:
          "Securely connecting various cloud services for data storage and notifications into a cohesive and performant system.",
      },
      {
        icon: Repeat,
        title: "High-Level API Performance",
        description:
          "Ensuring the API's performance was optimized to reduce costs on services and increase user productivity.",
      },
      {
        icon: ShieldAlert,
        title: "Advanced Security",
        description:
          "Implementing token-based authentication and a cryptography setup for advanced security and confidentiality of sensitive user data.",
      },
    ],
    resultsIntro:
      "The new API transformed Cohesive's internal operations, leading to significant gains in efficiency, data accuracy, and business intelligence.",
    results: [
      {
        icon: TrendingUp,
        title: "Increased Productivity",
        description:
          "The optimized performance of the API reduced user time and increased the overall productivity rate of the firm.",
      },
      {
        icon: CheckCircle,
        title: "Centralized Data Management",
        description:
          "The API provided a single source of truth for all client and financial data, eliminating inconsistencies.",
      },
      {
        icon: BarChart,
        title: "Enhanced Business Insights",
        description:
          "Real-time dashboards provided leadership with unprecedented visibility into firm performance.",
      },
    ],
    conclusion:
      "The Cohesive API project highlights our ability to build complex, mission-critical backend systems. This secure, scalable solution serves as the digital foundation for their entire operation, driving efficiency and enabling data-driven decisions. We used Svelte, Python with FastAPI, and AWS notification services to build this solution.",
    language: "Svelte / Python / FastAPI / AWS / PostgreSQL / Node.js",
    timescale: "20 Weeks",
    system: "Svelte / Python",
    images: [], // No additional images - private API project
  },
  "summarize-ai": {
    title: "ShortSummaryAI: Private AI Text Summarization Backend",
    industry: "AI / SaaS",
    heroImage: "/summarizeintro.png",
    tagline: "Building Intelligent Systems with Open-Source AI",
    services: [
      "AI/ML Engineering",
      "Backend Development",
      "Cloud Infrastructure",
      "Vector Databases",
    ],
    description:
      "We developed a high-performance, private text summarization tool for a SaaS client, built on open-source AI models and advanced NLP techniques. The backend, designed for high availability and scalability, serves as a mission-critical component for their application.",
    objectivesIntro:
      "The goal was to create a secure, self-hosted summarization API that could outperform commercial alternatives in both speed and accuracy for specific document types, leveraging the power of open-source models.",
    objectives: [
      {
        icon: BrainCircuit,
        title: "Leverage Open-Source Models",
        description:
          "Fine-tune and deploy open-source LLMs from Hugging Face to create a powerful, cost-effective summarization engine.",
      },
      {
        icon: Database,
        title: "Implement RAG for Accuracy",
        description:
          "Use a vector database and Retrieval-Augmented Generation (RAG) to provide contextually aware and highly accurate summaries.",
      },
      {
        icon: Scaling,
        title: "Ensure High Availability",
        description:
          "Design a cloud architecture on AWS EC2 with auto-scaling to handle fluctuating workloads and ensure constant availability.",
      },
    ],
    challengesIntro:
      "The project required deep expertise in MLOps to optimize open-source models for production use and complex cloud architecture to ensure the system was both scalable and resilient.",
    challenges: [
      {
        icon: Cpu,
        title: "LLM Optimization",
        description:
          "Fine-tuning and quantizing large language models to run efficiently on EC2 instances without sacrificing summarization quality.",
      },
      {
        icon: Layers,
        title: "RAG Pipeline Complexity",
        description:
          "Building an efficient pipeline for document chunking, embedding, and retrieval to feed the correct context to the AI model.",
      },
      {
        icon: Server,
        title: "Infrastructure Automation",
        description:
          "Setting up a robust auto-scaling group and deployment pipeline to manage the GPU-enabled EC2 instances effectively.",
      },
    ],
    resultsIntro:
      "The SummarizeAI backend delivered a powerful, private, and highly scalable solution that met all client expectations for performance and accuracy.",
    results: [
      {
        icon: Zap,
        title: "Sub-Second Response Times",
        description:
          "The optimized models and efficient backend code delivered summarization results with extremely low latency.",
      },
      {
        icon: CheckCircle,
        title: "95% Factual Consistency",
        description:
          "The RAG implementation ensured summaries were factually grounded in the source documents, a key client requirement.",
      },
      {
        icon: Scaling,
        title: "Seamless Auto-Scaling",
        description:
          "The system flawlessly handled load tests of up to 1,000 concurrent requests, proving its production readiness.",
      },
    ],
    conclusion:
      "The ShortSummaryAI project is a testament to our expertise in applied AI and MLOps. We successfully harnessed the power of open-source models to build a secure, high-performance backend that provides significant value to the end-user. The API was built using Python with Django, Transformers, and LangChain, with token-based authentication and a cryptography setup for advanced security.",
    language: "Python / Django / Transformers / LangChain",
    timescale: "16 Weeks",
    system: "Python / Django",
    images: [], // No additional images - private API project
  },
};
