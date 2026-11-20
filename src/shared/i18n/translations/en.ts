import type { Dictionary } from "./ar";

const en = {
  common: {
    home: "Home",
    about: "About",
    services: "Services",
    projects: "Projects",
    blog: "Blog",
    contact: "Contact",
    readMore: "Read More",
    viewAll: "View All",
    getInTouch: "Get in Touch",
    mainNavigation: "Main navigation",
  },

  home: {
    greeting: "Hello, I'm Mostafa Ahmed",
    title: "Turning ideas into clear, useful digital experiences",
    description:
      "I design and build websites and digital products that help projects reach their audience and communicate their services clearly.",
    cta: "Explore My Work",
    availability: "Available for new projects",
    featuredEyebrow: "Selected work",
    featuredTitle: "Digital projects and experiences",
    featuredDescription:
      "These are starter concepts. This section will be updated with real projects and their details.",
    viewProjects: "View all projects",
  },

  about: {
    title: "About Me",
    description: "Learn more about me and my web development experience.",
  },

  projects: {
    eyebrow: "Selected concepts",
    title: "My Work & Projects",
    description:
      "Early concepts for a range of projects. These cards will be replaced with real work and details as they are added.",
    conceptLabel: "Project concept",
    storeTitle: "Online Store",
    storeCategory: "E-commerce",
    storeDescription:
      "A concept for a shopping experience that makes it easy to discover products, browse categories, and place an order.",
    dashboardTitle: "Admin Dashboard",
    dashboardCategory: "Data management",
    dashboardDescription:
      "A concept for an admin interface that brings key metrics together and presents data clearly.",
    platformTitle: "Services Platform",
    platformCategory: "Digital platform",
    platformDescription:
      "A concept for a platform that connects people with relevant services through a simple user journey.",
  },

  blog: {
    eyebrow: "Notes & learnings",
    title: "Blog",
    description:
      "A space for sharing practical ideas and experiences about building digital products and the web.",
    status: "Coming soon",
    comingSoon: "The first articles are in progress",
    statusDescription:
      "This space will feature practical content connected to projects, from the initial idea and user experience to implementation details.",
    topicsTitle: "Topics you'll find here",
    topicOne: "Building interfaces and user experiences",
    topicTwo: "Product development decisions",
    topicThree: "Lessons from project work",
  },

  contact: {
    eyebrow: "Let's talk about your project",
    title: "Get in touch",
    description:
      "If you have an idea or a project in progress, contact options will be available here soon.",
    status: "Contact details are on the way",
    statusDescription:
      "I'm preparing the contact details. In the meantime, you can explore the project concepts on my work page.",
    projectsLink: "Explore projects",
  },

  metadata: {
    title: "Mostafa Ahmed | Digital Projects & Experiences",
    description:
      "Explore digital projects and experiences in website and product design and development.",
    template: "%s | Mostafa Ahmed",
  },
} satisfies Dictionary;

export default en;
