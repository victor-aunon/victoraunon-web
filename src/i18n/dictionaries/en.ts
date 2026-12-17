import type { Dictionary } from '../types';

export const enDictionary: Dictionary = {
  common: {
    siteName: 'Víctor Auñón',
    authorPhotoAlt: 'Photo of Víctor Auñón',
    skipToContent: 'Skip to content',
    languageSwitcherLabel: 'Language switcher',
    switchToEs: 'Switch language to Spanish',
    switchToEn: 'Switch language to English',
    minutesRead: 'min read',
    readMore: 'Read article',
    backToHome: 'Back to home',
  },
  nav: {
    ariaLabel: 'Primary navigation',
    openMenuAria: 'Open navigation menu',
    articles: 'Articles',
    projects: 'Projects',
    services: 'For clients/Services',
    about: 'About me',
    contactCta: 'Let’s work together',
  },
  footer: {
    tagline: 'Software architecture, digital craftsmanship, and applied product AI.',
    ariaLabel: 'Footer links',
    archive: 'Archive',
    about: 'About me',
    legal: 'Legal notice',
    privacy: 'Privacy policy',
    cookies: 'Cookies policy',
    colophon: 'Hosted soberly and lightly on my own workshop cloud.',
    linkedinLocale: 'en-US',
  },
  cookiesBanner: {
    message:
      'We use an essential technical cookie and, only with your consent, Disqus cookies for comments. Our analytics (Umami) does not use cookies.',
    policyLink: 'Cookies policy',
    accept: 'Accept',
    reject: 'Reject',
  },
  home: {
    heroEyebrow: 'Workshop Notebook · Engineering & Product',
    heroTitleStart: 'Software architecture with ',
    heroTitleEmphasis: 'tactile weight',
    heroTitleEnd: ' and artisanal rigor.',
    heroSubtitle:
      'Field notes on frontend systems, TypeScript, React, Next.js, and local AI model inference. Less noise, stronger fundamentals.',
    filterAriaLabel: 'Filter articles by category',
    filterAll: 'All',
    filterTutorials: 'Tutorials',
    filterProjects: 'Projects',
    filterOpinion: 'Opinion',
    emptyCategory: 'There are no publications in this category yet.',
    sectionTutorials: {
      index: '01',
      title: 'Tutorials & Field Guides',
      subtitle: 'Architecture, patterns, and engineering decisions explained from real practice.',
    },
    sectionProjects: {
      index: '02',
      title: 'Projects & Workshop Artifacts',
      subtitle: 'Experiments, tools, and products crafted with obsessive attention to detail.',
      ctaLabel: 'View all projects',
    },
    sectionOpinion: {
      index: '03',
      title: 'Essays & Opinion',
      subtitle: 'Unhurried reflections on the craft of independent software engineering.',
    },
    servicesShowcase: {
      eyebrow: 'Services & Consultancy',
      title: 'Shall we build something solid together?',
      description:
        'I partner with product teams on frontend architecture, performance audits, and demanding web applications.',
      ctaLabel: 'Explore services & rates',
      cards: [
        {
          number: '01',
          title: 'Frontend Architecture',
          description:
            'Modular design, clear boundaries, and safe migrations to React 19 and Next.js.',
        },
        {
          number: '02',
          title: 'Design Systems',
          description:
            'Accessible component libraries, semantic tokens, and fluid micro-interactions.',
        },
        {
          number: '03',
          title: 'Applied Product AI',
          description:
            'Model routing, local inference, and AI-assisted workflows with predictable cost control.',
        },
      ],
    },
    dispatch: {
      eyebrow: 'Periodic Dispatch',
      title: 'Receive new workshop notes',
      description:
        'An occasional dispatch whenever something is genuinely worth reading. No spam, no algorithms.',
      placeholder: 'you@email.com',
      submit: 'Subscribe',
      successMessage: 'Subscribed! Thanks for joining the dispatch.',
      invalidEmail: 'Please enter a valid email address.',
    },
  },
  postsArchive: {
    title: 'Article Archive',
    eyebrow: 'Complete Index',
    description: 'Every article, tutorial, and technical note published in the workshop notebook.',
    searchPlaceholder: 'Search by title, topic, or tag…',
    noResults: 'No articles matched your search query.',
    popularTags: 'Popular tags',
  },
  postDetail: {
    tocTitle: 'In this article',
    shareLabel: 'Share',
    copyLink: 'Copy link',
    copiedLink: 'Link copied',
    fallbackNotice: 'This article is currently available only in Spanish.',
    recommendedTitle: 'Recommended readings',
    recommendedSubtitle: 'More related notes from the workshop notebook.',
    consultancyEyebrow: 'Consultancy & Architecture',
    consultancyTitle: 'Need to apply these ideas with your team?',
    consultancyDescription:
      'I work side-by-side with engineering teams to design sustainable architectures and unblock critical bottlenecks.',
    consultancyCta: 'Explore collaboration models',
    repositoryLabel: 'Repository',
    viewRepository: 'View source code',
    fieldNoteLabel: 'Field note',
    copyCode: 'Copy',
    copiedCode: 'Copied',
    notFoundTitle: 'Article not found',
    notFoundDescription:
      'The article you are looking for does not exist or has moved within the notebook.',
    notFoundCta: 'Back to archive',
  },
  projectsPage: {
    metaTitle: 'Víctor Auñón — Projects & Workshop Artifacts',
    metaDescription:
      'Selected projects, frontend architectures, design systems, and workshop tools crafted by Víctor Auñón.',
    filterAriaLabel: 'Filter projects by discipline',
    filterAll: 'All',
    filterArchitecture: 'Architecture',
    filterDesignSystems: 'Design Systems',
    filterTooling: 'Tooling',
    featuredHeading: 'Featured projects',
    workshopHeading: 'Workshop tools',
    workshopSubtitle: 'Focused utilities, libraries, and open experiments.',
    liveDemo: 'Live demo',
    viewRepo: 'Repository',
    readCaseStudy: 'Read case study',
    errorTitle: 'Could not load the project catalog',
    errorDescription: 'An error occurred while retrieving the workshop projects.',
    errorRetry: 'Retry',
  },
  servicesPage: {
    metaTitle: 'Víctor Auñón — Services & Consultancy',
    metaDescription:
      'Frontend architecture consultancy, design systems, performance audits, and product engineering with Víctor Auñón.',
    modalitiesHeading: 'Collaboration models',
    methodologyHeading: 'Execution methodology',
    fitHeading: 'Project fit',
    fitForYou: 'A great fit if…',
    fitNotForYou: 'Probably not the right fit if…',
    faqHeading: 'Frequently asked questions',
    errorTitle: 'Could not load the services page',
    errorDescription: 'An error occurred while retrieving the services information.',
    errorRetry: 'Retry',
  },
  aboutPage: {
    metaTitle: 'Víctor Auñón — About & Career',
    metaDescription:
      'Background, engineering principles, and tech stack of Víctor Auñón: from PhD in Mechanical Engineering at UPV to Senior FullStack Developer focused on TypeScript, React, Next.js, and AI.',
    errorTitle: 'Could not load the biography',
    errorDescription: 'An error occurred while retrieving the career profile.',
    errorRetry: 'Retry',
  },
  contactPage: {
    metaTitle: 'Víctor Auñón — Contact',
    metaDescription:
      'Get in touch with Víctor Auñón for frontend architecture consultancy, web projects, or technical collaborations.',
    eyebrow: 'Direct contact',
    title: 'Let’s talk about your project',
    subtitle:
      'Tell me what you are building, the technical challenge ahead, or how I can help your team.',
    topicLabel: 'Inquiry topic',
    topics: {
      architecture: 'Architecture',
      consulting: 'Consulting',
      product: 'Product',
      general: 'General',
    },
    nameLabel: 'Name',
    namePlaceholder: 'Your name',
    emailLabel: 'Email',
    emailPlaceholder: 'you@email.com',
    messageLabel: 'Message',
    messagePlaceholder: 'Project context, rough timeline, and goals…',
    privacyPrefix: 'I have read and accept the',
    privacyLinkLabel: 'Privacy policy',
    submit: 'Send message',
    sending: 'Sending…',
    successTitle: 'Message received',
    successMessage:
      'Thank you for reaching out. I will review your inquiry personally and get back to you shortly.',
    sendAnother: 'Send another inquiry',
    errorMessage: 'Could not send your message. Please try again or email me directly.',
    rateLimitedMessage:
      'Too many submissions in a short time. Please wait a few minutes and try again.',
    validationErrors: {
      name: 'Please enter your name (at least 2 characters).',
      email: 'Please enter a valid email address.',
      message: 'Please share a bit more context (at least 10 characters).',
      privacy: 'You must accept the privacy policy before submitting.',
    },
    asideTitle: 'Direct communication channels',
    asideDescription:
      'If you prefer reaching out directly or scheduling an initial technical fit call, here are my direct channels.',
    responseSla: 'Personal reply within 24–48 business hours',
    locationLabel: 'Valencia, Spain · Remote (CET)',
    directEmailLabel: 'Direct email',
    whatsappLabel: 'Business WhatsApp',
    whatsappBadge: 'Direct message',
    whatsappPrefill: 'Hi Víctor, reaching out from victoraunon.com to discuss a project.',
    bookingCtaLabel: 'Book a discovery call',
    errorTitle: 'Could not load the contact page',
    errorDescription:
      'Something went wrong while preparing the contact form. You can retry loading or email me directly at hola@victoraunon.com.',
    errorRetry: 'Retry',
  },
  legalPage: {
    metaTitle: 'Víctor Auñón — Legal Notice',
    metaDescription: 'Legal notice and terms of use for victoraunon.com.',
    title: 'Legal notice',
    updatedLabel: 'Last updated: 2026',
    sections: [
      {
        heading: '1. Identifying information',
        paragraphs: [
          'In accordance with Spanish Law 34/2002 (LSSI-CE), this website is owned by Angel Auñón García (Víctor Auñón), operating under victoraunon.com with contact email hola@victoraunon.com.',
        ],
      },
      {
        heading: '2. Intellectual property',
        paragraphs: [
          'All editorial texts, designs, code snippets, and assets published on this website belong to their owner or are licensed accordingly, unless stated otherwise in linked open-source repositories.',
        ],
      },
      {
        heading: '3. Liability',
        paragraphs: [
          'Articles and tutorials are provided for informational and educational purposes. The owner assumes no liability for improper use of published code examples.',
        ],
      },
    ],
  },
  privacyPage: {
    metaTitle: 'Víctor Auñón — Privacy Policy',
    metaDescription: 'Privacy and data protection policy for victoraunon.com.',
    title: 'Privacy policy',
    updatedLabel: 'Last updated: 2026',
    sections: [
      {
        heading: '1. Data controller',
        paragraphs: [
          'Controller: Angel Auñón García (Víctor Auñón). Contact email: hola@victoraunon.com.',
        ],
      },
      {
        heading: '2. Purpose & legal basis',
        paragraphs: [
          'Information submitted via the contact form is used solely to reply to your inquiry, based on your explicit consent when submitting the form.',
        ],
      },
      {
        heading: '3. Your rights',
        paragraphs: [
          'You may exercise your rights of access, rectification, erasure, and objection by emailing hola@victoraunon.com.',
        ],
      },
    ],
  },
  cookiesPage: {
    metaTitle: 'Víctor Auñón — Cookies Policy',
    metaDescription: 'Detailed information about cookies used on victoraunon.com.',
    title: 'Cookies policy',
    intro:
      'This site uses an essential technical cookie and, only with your consent, third-party Disqus cookies for comments. Site analytics (Umami) runs without cookies.',
    tableHeaders: {
      name: 'Name',
      provider: 'Provider',
      purpose: 'Purpose',
      expiry: 'Duration',
    },
    manageHeading: 'Managing preferences',
    manageDescription:
      'You can accept, reject, or delete cookies at any time through your browser settings.',
  },
};
