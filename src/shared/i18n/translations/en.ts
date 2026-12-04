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
    footerNavigation: "Footer navigation",
    legalNavigation: "Legal",
    privacyPolicy: "Privacy policy",
    termsOfUse: "Terms of use",
    cookiePolicy: "Cookies",
    footerDescription:
      "I design and build clear, easy-to-use websites and digital products.",
    copyrightName: "Mostafa Ahmed",
    allRightsReserved: "All rights reserved",
  },

  home: {
    title: "From an idea to a digital experience worth seeing",
    titleHighlight: "digital experience",
    description:
      "I turn your ideas into digital experiences tailored to your vision, with a smooth user experience, fast performance, and a high level of security.",
    cta: "Explore My Work",
    chipFast: "Fast Performance",
    chipSeo: "Smooth User Experience",
    chipBilingual: "Custom Design",
    visualStatus: "Where your ideas begin.",
    servicesEyebrow: "What I offer",
    servicesTitle: "A Digital Solution for Every Idea.",
    servicesDescription:
      "I design and develop websites, products, and digital systems tailored to each project’s needs, with a focus on user experience, fast performance, and ease of management and future development.",
    serviceOneTitle: "Websites That Reflect Your Identity",
    serviceOneDescription:
      "Websites for individuals and businesses to showcase their work and services, and build a digital presence that helps them reach more customers.",
    serviceTwoTitle: "Complete E-commerce Stores",
    serviceTwoDescription:
      "Building complete online stores to manage products, orders, and sales while providing customers with a smooth shopping experience.",
    serviceThreeTitle: "SaaS Platforms",
    serviceThreeDescription:
      "Developing scalable digital products that provide subscription-based services to individuals and businesses through B2C or B2B models.",
    serviceFourTitle: "Custom Business Management Systems",
    serviceFourDescription:
      "Developing business management systems with multiple user accounts, different permission levels, and features tailored to each organization’s needs.",
    serviceFiveTitle: "Existing Systems Development & Optimization",
    serviceFiveDescription:
      "Improving existing websites, applications, and systems by adding new features, enhancing performance and user experience, and upgrading the technical architecture.",
    serviceSixTitle: "From Idea & Figma Design to a Complete Website",
    serviceSixDescription:
      "Turning your ideas and Figma designs into complete websites, with custom functionality, optimized performance, and a seamless user experience.",
    productsEyebrow: "Digital Products",
    productsTitle: "Products",
    productsDescription:
      "Integrated digital products designed to simplify business management and improve operational efficiency across different industries.",
    productPreview: "Preview product",
    featuredEyebrow: "Selected work",
    featuredTitle: "Digital projects and experiences",
    featuredDescription:
      "These are starter concepts. This section will be updated with real projects and their details.",
    viewProjects: "View all projects",
  },

  about: {
    eyebrow: "About me",
    title: "About Me",
    description:
      "Meet Mostafa Ahmed, a Full-stack Next.js developer building modern web applications with React, Next.js, and TypeScript.",
    heroTitle: "I'm Mostafa Ahmed, building fast, scalable web applications",
    heroHighlight: "web applications",
    role: "Full-stack Next.js Developer",
    summary:
      "I build modern, responsive interfaces and Next.js full-stack features with reusable components, clean architecture, and strong performance.",
    statExperience: "Years of freelance work",
    statSkills: "Technologies & skills",
    statAreas: "Technical areas",
    principlesEyebrow: "How I work",
    principlesTitle: "How I build projects",
    principlesDescription:
      "Four principles I rely on in every project, from the first line of code to delivery.",
    principleOneTitle: "Clean architecture",
    principleOneDescription:
      "I organize every project into clear modules so it stays easy to maintain and grow as the project evolves.",
    principleTwoTitle: "Reusable components",
    principleTwoDescription:
      "I build interfaces from independent components that keep the design consistent and reduce repetition.",
    principleThreeTitle: "Performance first",
    principleThreeDescription:
      "I care about application speed and performance optimization across both the frontend and the server.",
    principleFourTitle: "Direct communication",
    principleFourDescription:
      "I work directly with clients to turn requirements into production-ready applications.",
    skillsEyebrow: "Tools & technologies",
    skillsTitle: "Technical skills",
    skillsDescription:
      "The technologies I use to build interfaces and full-stack systems.",
    skillLanguagesTitle: "Programming languages",
    skillFrontendTitle: "Frontend development",
    skillBackendTitle: "Backend development",
    skillDataTitle: "Databases & ORM",
    skillStylingTitle: "UI libraries & styling",
    skillToolsTitle: "Tools & version control",
    experienceEyebrow: "Experience",
    experienceTitle: "Professional experience",
    experienceDescription:
      "My journey building web applications and working directly with clients.",
    experienceRole: "Freelance Full-stack Next.js Developer",
    experienceType: "Freelance",
    experienceStart: "April 2023",
    experiencePresent: "Present",
    experienceItemOne:
      "Developed modern, responsive web applications using React.js and Next.js across multiple freelance projects.",
    experienceItemTwo:
      "Applied component-based architecture to build reusable, maintainable UI components for frontend and full-stack applications.",
    experienceItemThree:
      "Implemented full-stack functionality using Next.js Server Actions and Route Handlers to manage application logic and data flow.",
    experienceItemFour:
      "Integrated data sources using Prisma ORM and MongoDB across project builds.",
    experienceItemFive:
      "Structured applications for maintainability, scalability, and long-term code organization.",
    experienceItemSix:
      "Collaborated directly with clients to translate requirements into functional, production-ready web applications.",
    ctaTitle: "Have an idea or a project?",
    ctaDescription:
      "Tell me about it and I'll get back to you on WhatsApp with what fits your request.",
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
    minutes: "min read",
    emptyTitle: "No published articles",
    emptyDescription:
      "New articles will appear here after they are published from the admin panel.",
  },

  contact: {
    eyebrow: "Let's talk about your project",
    title: "Get in touch",
    description:
      "Answer a few quick questions and I'll get back to you on WhatsApp with what fits your request.",
    wizard: {
      stepOf: "Step {current} of {total}",
      next: "Next",
      back: "Back",
      submit: "Send request",
      required: "This field is required",
      invalidWhatsapp: "Enter a valid WhatsApp number with country code",
      notesTooLong: "Maximum 1000 characters",
      errors: {
        invalid:
          "The request data is invalid. Review the fields and try again.",
        rateLimited: "You sent too many requests. Please try again shortly.",
        failed: "Could not send the request. Please try again.",
      },
      greeting: {
        type: "Welcome! Let's start by getting to know each other.",
        companyIntro:
          "Welcome! I'm glad your company thought of me, tell me about it.",
        infoCustomer: "Welcome! I'm happy to help, tell me about yourself.",
        infoCustomerNamed:
          "Nice to meet you, {name}! Complete your details so I can reach you.",
        infoCompany: "Welcome from {company}! Tell me about yourself.",
        infoCompanyNamed:
          "Nice to meet you, {name} from {company}! Complete your details so I can reach you.",
        interest: "Great to meet you, {name}! What do you need?",
        choiceService: "Good call, {name}! Which service fits you?",
        choiceProduct: "Awesome, {name}! Which system interests you?",
        job: "Thanks, {name}! Tell me about the role offered by {company}.",
        notesService: 'Almost done, {name}! Add any details about "{choice}".',
        notesProduct: 'Almost done, {name}! Add any details about "{choice}".',
        notesJob:
          "Last step, {name}! Any other details about the {company} offer?",
      },
      type: {
        title: "Welcome, who are you?",
        description: "Pick what describes you so the request fits you.",
        customer: "Customer",
        customerDescription: "I'm requesting a service or product for myself.",
        company: "Company",
        companyDescription: "I represent a company offering you a job.",
      },
      company: {
        title: "Company details",
        description:
          "Tell me about your company so I know who the offer is from.",
        name: "Company name",
        namePlaceholder: "e.g. Acme Inc.",
        jobTitle: "Your role",
        jobTitlePlaceholder: "e.g. HR manager",
        size: "Company size",
        sizePlaceholder: "Select company size",
        sizeSmall: "1 - 10 employees",
        sizeMedium: "11 - 50 employees",
        sizeLarge: "51 - 200 employees",
        sizeEnterprise: "200+ employees",
      },
      info: {
        title: "Your details",
        description: "I'll only use them to get in touch with you.",
        firstName: "First name",
        firstNamePlaceholder: "e.g. Ahmed",
        lastName: "Last name",
        lastNamePlaceholder: "e.g. Mohamed",
        whatsapp: "WhatsApp number",
        whatsappPlaceholder: "201012345678",
        whatsappHint:
          "Enter the number with country code and without the + sign. It must have WhatsApp.",
      },
      interest: {
        title: "What do you need?",
        description: "Choose what fits your request.",
        service: "Service",
        serviceDescription: "A website, store, or custom system.",
        product: "Product",
        productDescription: "I'd like to learn more about a digital product.",
      },
      service: {
        title: "Choose the service type",
        description: "Pick the service closest to what you want built.",
      },
      product: {
        title: "Choose the product",
        description: "Pick the system you'd like to know more about.",
      },
      job: {
        title: "Job offer details",
        description:
          "Describe the role and its nature so I can evaluate the offer.",
        offerTitle: "Job title",
        offerTitlePlaceholder: "e.g. Frontend developer",
        employmentType: "Employment type",
        employmentTypePlaceholder: "Select employment type",
        fullTime: "Full-time",
        partTime: "Part-time",
        contract: "Contract",
        freelance: "Freelance",
        workMode: "Work mode",
        workModePlaceholder: "Select work mode",
        remote: "Remote",
        onsite: "On-site",
        hybrid: "Hybrid",
      },
      notes: {
        title: "Any additional notes?",
        description: "Optional, but it helps me prepare a more accurate reply.",
        label: "Your notes",
        servicePlaceholder:
          "Describe your idea, what you need from the service, or any important details...",
        productPlaceholder:
          "Describe your needs or any details that help me understand your request...",
        jobPlaceholder:
          "Describe the responsibilities, expected salary, work location, or any important details...",
      },
      success: {
        title: "Thank you, {name}!",
        description:
          "I truly appreciate you reaching out, and I'll get back to you on WhatsApp very soon.",
        titleCompany: "Thank you, {name}!",
        descriptionCompany:
          "I appreciate {company} thinking of me for this opportunity. I'll review the offer and reply on WhatsApp shortly.",
        toast: "Your request was sent successfully",
        again: "New request",
        projects: "Explore projects",
      },
    },
  },

  metadata: {
    title: "Mostafa Ahmed | Digital Projects & Experiences",
    description:
      "Explore digital projects and experiences in website and product design and development.",
    template: "%s | Mostafa Ahmed",
  },
} satisfies Dictionary;

export default en;
