export const SUPPORTED_LOCALES = ['es', 'en'] as const;

export type Locale = (typeof SUPPORTED_LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'es';

export type RouteKey =
  | 'home'
  | 'projects'
  | 'services'
  | 'about'
  | 'posts'
  | 'contact'
  | 'cookies'
  | 'legal'
  | 'privacy';

export interface Dictionary {
  readonly common: {
    readonly siteName: string;
    readonly authorPhotoAlt: string;
    readonly skipToContent: string;
    readonly languageSwitcherLabel: string;
    readonly switchToEs: string;
    readonly switchToEn: string;
    readonly minutesRead: string;
    readonly readMore: string;
    readonly backToHome: string;
  };
  readonly nav: {
    readonly ariaLabel: string;
    readonly openMenuAria: string;
    readonly articles: string;
    readonly projects: string;
    readonly services: string;
    readonly about: string;
    readonly contactCta: string;
  };
  readonly footer: {
    readonly tagline: string;
    readonly ariaLabel: string;
    readonly archive: string;
    readonly about: string;
    readonly legal: string;
    readonly privacy: string;
    readonly cookies: string;
    readonly colophon: string;
    readonly linkedinLocale: string;
  };
  readonly cookiesBanner: {
    readonly message: string;
    readonly policyLink: string;
    readonly accept: string;
    readonly reject: string;
  };
  readonly home: {
    readonly heroEyebrow: string;
    readonly heroTitleStart: string;
    readonly heroTitleEmphasis: string;
    readonly heroTitleEnd: string;
    readonly heroSubtitle: string;
    readonly filterAriaLabel: string;
    readonly filterAll: string;
    readonly filterTutorials: string;
    readonly filterProjects: string;
    readonly filterOpinion: string;
    readonly emptyCategory: string;
    readonly sectionTutorials: {
      readonly index: string;
      readonly title: string;
      readonly subtitle: string;
    };
    readonly sectionProjects: {
      readonly index: string;
      readonly title: string;
      readonly subtitle: string;
      readonly ctaLabel: string;
    };
    readonly sectionOpinion: {
      readonly index: string;
      readonly title: string;
      readonly subtitle: string;
    };
    readonly servicesShowcase: {
      readonly eyebrow: string;
      readonly title: string;
      readonly description: string;
      readonly ctaLabel: string;
      readonly cards: readonly {
        readonly number: string;
        readonly title: string;
        readonly description: string;
      }[];
    };
    readonly dispatch: {
      readonly eyebrow: string;
      readonly title: string;
      readonly description: string;
      readonly placeholder: string;
      readonly submit: string;
      readonly successMessage: string;
      readonly invalidEmail: string;
    };
  };
  readonly postsArchive: {
    readonly title: string;
    readonly eyebrow: string;
    readonly description: string;
    readonly searchPlaceholder: string;
    readonly noResults: string;
    readonly popularTags: string;
  };
  readonly postDetail: {
    readonly tocTitle: string;
    readonly shareLabel: string;
    readonly copyLink: string;
    readonly copiedLink: string;
    readonly fallbackNotice: string;
    readonly recommendedTitle: string;
    readonly recommendedSubtitle: string;
    readonly consultancyEyebrow: string;
    readonly consultancyTitle: string;
    readonly consultancyDescription: string;
    readonly consultancyCta: string;
    readonly repositoryLabel: string;
    readonly viewRepository: string;
    readonly fieldNoteLabel: string;
    readonly copyCode: string;
    readonly copiedCode: string;
    readonly notFoundTitle: string;
    readonly notFoundDescription: string;
    readonly notFoundCta: string;
  };
  readonly projectsPage: {
    readonly metaTitle: string;
    readonly metaDescription: string;
    readonly filterAriaLabel: string;
    readonly filterAll: string;
    readonly filterArchitecture: string;
    readonly filterDesignSystems: string;
    readonly filterTooling: string;
    readonly featuredHeading: string;
    readonly workshopHeading: string;
    readonly workshopSubtitle: string;
    readonly liveDemo: string;
    readonly viewRepo: string;
    readonly readCaseStudy: string;
    readonly errorTitle: string;
    readonly errorDescription: string;
    readonly errorRetry: string;
  };
  readonly servicesPage: {
    readonly metaTitle: string;
    readonly metaDescription: string;
    readonly modalitiesHeading: string;
    readonly methodologyHeading: string;
    readonly fitHeading: string;
    readonly fitForYou: string;
    readonly fitNotForYou: string;
    readonly faqHeading: string;
    readonly errorTitle: string;
    readonly errorDescription: string;
    readonly errorRetry: string;
  };
  readonly aboutPage: {
    readonly metaTitle: string;
    readonly metaDescription: string;
    readonly errorTitle: string;
    readonly errorDescription: string;
    readonly errorRetry: string;
  };
  readonly contactPage: {
    readonly metaTitle: string;
    readonly metaDescription: string;
    readonly eyebrow: string;
    readonly title: string;
    readonly subtitle: string;
    readonly topicLabel: string;
    readonly topics: {
      readonly architecture: string;
      readonly consulting: string;
      readonly product: string;
      readonly general: string;
    };
    readonly nameLabel: string;
    readonly namePlaceholder: string;
    readonly emailLabel: string;
    readonly emailPlaceholder: string;
    readonly messageLabel: string;
    readonly messagePlaceholder: string;
    readonly privacyPrefix: string;
    readonly privacyLinkLabel: string;
    readonly submit: string;
    readonly sending: string;
    readonly successTitle: string;
    readonly successMessage: string;
    readonly sendAnother: string;
    readonly errorMessage: string;
    readonly rateLimitedMessage: string;
    readonly validationErrors: {
      readonly name: string;
      readonly email: string;
      readonly message: string;
      readonly privacy: string;
    };
    readonly asideTitle: string;
    readonly asideDescription: string;
    readonly responseSla: string;
    readonly locationLabel: string;
    readonly directEmailLabel: string;
    readonly whatsappLabel: string;
    readonly whatsappBadge: string;
    readonly whatsappPrefill: string;
    readonly bookingCtaLabel: string;
    readonly errorTitle: string;
    readonly errorDescription: string;
    readonly errorRetry: string;
  };
  readonly legalPage: {
    readonly metaTitle: string;
    readonly metaDescription: string;
    readonly title: string;
    readonly updatedLabel: string;
    readonly sections: readonly {
      readonly heading: string;
      readonly paragraphs: readonly string[];
    }[];
  };
  readonly privacyPage: {
    readonly metaTitle: string;
    readonly metaDescription: string;
    readonly title: string;
    readonly updatedLabel: string;
    readonly sections: readonly {
      readonly heading: string;
      readonly paragraphs: readonly string[];
    }[];
  };
  readonly cookiesPage: {
    readonly metaTitle: string;
    readonly metaDescription: string;
    readonly title: string;
    readonly intro: string;
    readonly tableHeaders: {
      readonly name: string;
      readonly provider: string;
      readonly purpose: string;
      readonly expiry: string;
    };
    readonly manageHeading: string;
    readonly manageDescription: string;
  };
}

export interface ClientDictionary {
  readonly common: Pick<
    Dictionary['common'],
    'languageSwitcherLabel' | 'switchToEs' | 'switchToEn'
  >;
  readonly nav: Dictionary['nav'];
  readonly home: Pick<Dictionary['home'], 'filterAriaLabel'>;
  readonly contactPage: Pick<
    Dictionary['contactPage'],
    'eyebrow' | 'errorTitle' | 'errorDescription' | 'errorRetry'
  >;
}
