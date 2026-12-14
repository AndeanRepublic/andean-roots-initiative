import type { Translations } from './es';
import type { ContactSocialPlatform } from '../types';

const en: Translations = {
  site: {
    name: 'Andean Roots Initiative',
    description:
      'We strengthen Andean communities through education, innovation and access to sustainable economic opportunities.',
    ogLocale: 'en_US',
    ogImageAlt: 'Andean Roots Initiative logo over an Andean portrait',
  },

  legal: {
    navAriaLabel: 'Legal documents',
    tabs: [
      { label: 'Terms and conditions', slug: 'terms' },
      { label: 'Privacy policy', slug: 'privacy' },
    ],
    tocTitle: 'Contents',
    closingTitle: 'Questions?',
    contactText: 'Write to us and someone from the team will reply personally.',
    contactEmail: 'hola@andeanrootsinitiative.org',
  },

  common: {
    socialLinks: [
      {
        platform: 'twitter' as ContactSocialPlatform,
        ariaLabel: 'X (Twitter)',
        href: 'https://twitter.com',
      },
      {
        platform: 'facebook' as ContactSocialPlatform,
        ariaLabel: 'Facebook',
        href: 'https://facebook.com',
      },
      {
        platform: 'instagram' as ContactSocialPlatform,
        ariaLabel: 'Instagram',
        href: 'https://instagram.com',
      },
      {
        platform: 'linkedin' as ContactSocialPlatform,
        ariaLabel: 'LinkedIn',
        href: 'https://linkedin.com',
      },
    ],
    whatsappHref: 'https://wa.me/51984000000',
    floatingDonateLabel: 'Donate now',
    floatingWhatsappAriaLabel: 'Contact us on WhatsApp',
  },
  header: {
    brandAriaLabel: 'Andean Roots Initiative - Home',
    mobileMenuAriaLabel: 'Open navigation',
    navLinks: [
      { label: 'Home', slug: 'Home' },
      { label: 'About Us', slug: 'About' },
      { label: 'Programs', slug: 'programs' },
      { label: 'Contact', slug: 'contact' },
    ],
  },

  hero: {
    titleTop: 'Andean roots',
    titleBottom: 'that transform the future',
    subheading:
      'We drive education, innovation and entrepreneurship in Andean communities to generate sustainable opportunities and connect local talent with the world.',
    ctaText: 'BE AN ALLY',
    ctaHref: '#impacto',
    scrollLabel: 'SCROLL DOWN',
    scrollAriaLabel: 'Scroll down',
  },

  challenge: {
    label: 'THE CHALLENGE WE FACE',
    firstCardCoverSrc: '/home-assets/Problem/card_cover_1.png',
    secondCardCoverSrc: '/home-assets/Problem/card_cover_2.png',
    thirdCardCoverSrc: '/home-assets/Problem/card_cover_3.png',
    introStart:
      'Many Andean communities face barriers to accessing quality education, technological tools and economic opportunities.',
    introMutedStart:
      ' Despite the enormous cultural and productive potential of the Andes, there is a ',
    introHighlight: 'significant gap',
    introEnd: ' that limits sustainable development.',
    firstCardTitle: 'LIMITED ACCESS TO FUTURE EDUCATION',
    firstCardHeadline: 'Barrier',
    firstCardDescription:
      'The digital divide and the lack of training in STEAM skills and emerging technologies limit opportunities for young people in rural areas.',
    secondCardTitle: 'Paradox',
    secondCardDescription:
      'Producers have enormous productive and cultural potential, but lack access to quality tools and sustainable markets.',
    thirdCardTag: 'Tradition, stagnation, risk',
    thirdCardTitle: 'Work that generates no wealth',
    thirdCardDescription:
      "Without access to digital markets, the world's best products are invisible.",
    secondCardImageAlt: 'Andean community in a rural setting',
    thirdCardImageAlt: 'Andean artisan hands',
  },

  about: {
    label: 'ABOUT THE INITIATIVE',
    titleTop: 'Architects of',
    titleBottom: 'Andean development',
    tags: [
      { label: 'Future education', icon: 'computer' as const },
      { label: 'Productive development', icon: 'gear' as const },
      { label: 'Market access', icon: 'cart' as const },
      { label: 'Emerging technologies', icon: 'bulb' as const },
      { label: 'Strategic alliances', icon: 'handshake' as const },
      { label: 'Quality standards', icon: 'target' as const },
    ],
    description:
      "Andean Roots Initiative is a social innovation platform that operates at the intersection of local talent and global opportunities. Our model strengthens Andean communities through a three-dimensional system: we develop capabilities in digital and productive skills, forge alliances with key institutions, and ensure access to competitive markets. We don't just drive ventures; we build the sustainable value chains the future demands.",
    originTitle: 'THE ORIGIN OF CHANGE',
    originDescription:
      'Discover the history and values that drive our mission to transform the Andes through social innovation.',
    originCtaText: 'LEARN MORE ABOUT US',
    originCtaHref: 'About',
    bannerImageAlt: 'Initiative members in an Andean community',
  },

  action: {
    label: 'OUR ACTION',
    headingTop: 'Transforming talent into',
    headingOpportunity: 'Opportunity',
    headingSustainable: 'Sustainable',
    subheading:
      'We drive programs that close the gap between rural potential and global markets, integrating tech education with high-level productive development.',
    programs: [
      {
        imageSrc: '/home-assets/Actions/education-img.png',
        imageAlt: 'Digital training in an Andean community',
        title: 'Future Education',
        description:
          'We train young people in digital skills and critical thinking, preparing them to lead the digital economy from their communities.',
        icon: 'computer' as const,
      },
      {
        imageSrc: '/home-assets/Actions/development-img.png',
        imageAlt: 'Participant in productive development program',
        title: 'Productive Development',
        description:
          'We elevate local competitiveness through innovation in product design, quality standards and cultural branding.',
        icon: 'gear' as const,
      },
      {
        imageSrc: '/home-assets/Actions/estrategic-img.png',
        imageAlt: 'Strategic alliance for territorial development',
        title: 'Strategic Articulation',
        description:
          'We act as a link between governments and private companies to fund and scale territorial development.',
        icon: 'chess' as const,
      },
      {
        imageSrc: '/home-assets/Actions/market-img.png',
        imageAlt: 'Market access for Andean products',
        title: 'Market Access',
        description:
          'We connect Andean talent with e-commerce platforms and export channels to ensure fair and sustainable income.',
        icon: 'cart' as const,
      },
    ],
  },

  numbers: {
    description:
      'We synchronize Andean talent with the global economy to create sustainable territorial impact.',
    stats: [
      { value: '5+', label: 'Articulated and strengthened communities' },
      { value: '10+', label: 'Entrepreneurs with market access' },
      { value: '100%', label: 'Fair trade guaranteed for producers and entrepreneurs' },
    ],
  },

  strategicPrograms: {
    label: 'STRATEGIC PROGRAMS',
    headingTop: 'Social innovation',
    headingBottom: 'in action',
    ctaText: 'SEE ALL PROGRAMS',
    ctaSlug: 'programs',
    location: 'Cusco, Peru',
    readMoreText: 'READ MORE',
    readMoreHref: '#program-detail',
    items: [
      {
        title: 'Andean Future Lab',
        imageSrc: '/home-assets/Programs/andean-future-lab-img.png',
        imageAlt: 'Youth participating in a working session',
        description:
          'We empower Andean youth with STEAM, artificial intelligence and critical thinking skills, closing technological gaps in rural areas.',
        metrics: [
          { label: 'YOUTH TRAINED', value: '50+' },
          { label: 'IMPACT', value: 'Increase in digital skills' },
        ],
      },
      {
        title: 'Andean Makers Program',
        imageSrc: '/home-assets/Programs/andean-makers-program-img.png',
        imageAlt: 'Weaving and artisanal production program',
        description:
          'We strengthen the competitiveness of artisans and producers with design innovation, premium quality control and cultural branding.',
        metrics: [
          { label: 'PRODUCERS STRENGTHENED', value: '100+' },
          { label: 'COMMUNITIES STRENGTHENED', value: '5+' },
          { label: 'IMPACT', value: 'Improvement in productive profitability' },
        ],
      },
      {
        title: 'Andean Market Access',
        imageSrc: '/home-assets/Programs/andean-market-access-img.png',
        imageAlt: 'Commercial alliance for market access',
        description:
          'We articulate connections with high-value markets, trade fairs and the Andean Republic marketplace, ensuring fair and sustainable commerce.',
        metrics: [
          { label: 'CONNECTED VENTURES', value: '10+' },
          { label: 'COMMERCIAL ALLIANCES', value: '12 buying companies' },
          { label: 'INCOME GENERATED', value: 'S/ 50,000+' },
        ],
      },
    ],
  },

  partners: {
    label: 'OUR COLLABORATORS',
    description:
      'We join efforts with institutions that share our vision of a world where Andean talent has no borders or technological gaps.',
    logos: [
      { src: '/home-assets/Partners/Logo 1.png', alt: 'Collaborating institution logo' },
      { src: '/home-assets/Partners/Logo 2.png', alt: 'Collaborating institution logo' },
      { src: '/home-assets/Partners/Logo 3.png', alt: 'Collaborating institution logo' },
      { src: '/home-assets/Partners/Logo 4.png', alt: 'Collaborating institution logo' },
    ],
  },

  cta: {
    title: "Let's transform the Andean territory together",
    description:
      'Join us as a strategic ally and help us connect the talent of our communities with the opportunities of the global economy.',
    ctaText: 'BE AN ALLY',
    ctaSlug: 'contact',
    donateText: 'DONATE NOW',
  },

  footer: {
    quickLinksTitle: 'Quick links',
    quickLinks: [
      { label: 'Home', slug: 'Home' },
      { label: 'About Us', slug: 'About' },
      { label: 'Programs', slug: 'programs' },
      { label: 'Contact', slug: 'contact' },
    ],
    supportTitle: 'Support',
    supportLinks: [
      { label: 'Privacy policy', slug: 'privacy' },
      { label: 'Terms and conditions', slug: 'terms' },
    ],
    contactsTitle: 'Contact',
    contacts: {
      email: {
        label: 'hola@andeanrootsinitiative.org',
        href: 'mailto:hola@andeanrootsinitiative.org',
      },
      phone: { label: '(123) 456-7890', href: 'tel:+11234567890' },
    },
    socialLinks: [
      { label: 'IG', href: '#' },
      { label: 'FB', href: '#' },
      { label: 'YT', href: '#' },
    ],
    copyright: '© 2026 Andean Roots Initiative. All rights reserved.',
  },

  aboutPage: {
    hero: {
      backgroundImageSrc: '/about-assets/hero/hero-img.png',
      backgroundImageAlt: 'Andean community in rural landscape',
      title: 'About us',
      breadcrumbAriaLabel: 'Breadcrumb',
      breadcrumb: [
        { label: 'Home', slug: 'Home' },
        { label: 'About us', slug: 'About', current: true },
      ],
    },
    history: {
      titleTop: 'Our',
      titleBottom: 'History',
      cards: [
        {
          imageSrc: '/about-assets/history/history-1.png',
          imageAlt: 'Andean woman in a crop field',
          offsetClass: 'dk:pt-16',
          paragraphs: [
            'In the Andes, talent is everywhere. In the hands that weave, in those who cultivate the land, in young people with ideas and a desire to learn.',
            'But for years, that talent has grown with limited opportunities, without access to quality education, technological tools or clear paths for development.',
          ],
        },
        {
          imageSrc: '/about-assets/history/history-2.png',
          imageAlt: 'Young Andean woman showing craftsmanship',
          offsetClass: '',
          paragraphs: [
            'Over time, an idea becomes clear: the challenge is not the lack of talent, but the lack of opportunities to harness it.',
            'In every community there is creativity, knowledge and capacity, but without access to training, innovation and connections, that potential rarely projects beyond its own territory.',
          ],
        },
        {
          imageSrc: '/about-assets/history/history-3.png',
          imageAlt: 'Andean girl in traditional clothing',
          offsetClass: 'dk:pt-35',
          paragraphs: [
            'It is from this reality that Andean Roots Initiative was born.',
            'An initiative that seeks to close that gap, strengthening local capacities and building a bridge between Andean communities and the opportunities of the modern world.',
          ],
        },
      ],
    },
    organization: {
      label: 'OUR ORGANIZATION',
      titleTop: 'Our',
      titleBottom: 'Purpose',
      coverImageSrc: '/about-assets/mision-vision/mission-vision.png',
      coverImageAlt: 'Andean representative in highland landscape',
      points: [
        {
          title: 'MISSION',
          description:
            'To drive education, innovation and entrepreneurship in Andean communities, strengthening their capabilities and generating sustainable opportunities that contribute to territorial development.',
          iconSrc: '/about-assets/mision-vision/flag-icon.png',
          iconAlt: 'Flag icon',
        },
        {
          title: 'VISION',
          description:
            'To be a leading organization in Latin America in social innovation and community development, promoting a sustainable model that connects the talent of Andean territories with global opportunities.',
          iconSrc: '/about-assets/mision-vision/target-icon.png',
          iconAlt: 'Target icon',
        },
      ],
    },
    values: {
      label: 'OUR VALUES',
      titleTop: 'What',
      titleBottom: 'moves us',
      description:
        'Our values guide every action, decision and collaboration we drive in Andean communities.',
      items: [
        {
          title: 'Commitment',
          description:
            'We act with responsibility and commitment to generate real and sustainable impact in Andean communities, building solutions that endure over time.',
          icon: 'commitment' as const,
        },
        {
          title: 'Cultural identity',
          description:
            'We recognize and value the knowledge, traditions and cultural richness of the Andes as the foundation for authentic and sustainable development.',
          icon: 'chakana' as const,
        },
        {
          title: 'Collaboration',
          description:
            'We believe in working together with communities, institutions and strategic allies to generate real and lasting impact.',
          icon: 'handshake' as const,
        },
      ],
    },
    focus: {
      label: 'FOCUS',
      titleTop: 'Strengthening',
      titleMiddle: 'local',
      titleBottom: 'capacities',
      description:
        'We believe that sustainable development in the Andes does not depend solely on external resources, but on enhancing the talent, identity and capabilities that already exist in communities, connecting them to real opportunities.',
      sideImages: [
        { src: '/about-assets/enfoque/enfoque-1.png', alt: 'Local team in community activity' },
        {
          src: '/about-assets/enfoque/enfoque-2.png',
          alt: 'Andean community in mountain landscape',
        },
      ],
      cards: [
        {
          title: 'Development from the local',
          description: 'We work from the knowledge, culture and capacities of each community.',
          icon: 'group' as const,
          offsetClass: '',
        },
        {
          title: 'Innovation with purpose',
          description:
            'We integrate technology, education and innovation to generate relevant and sustainable solutions.',
          icon: 'bulb' as const,
          offsetClass: 'dk:mt-19',
        },
        {
          title: 'Actor articulation',
          description: 'We connect communities with companies, institutions and strategic allies.',
          icon: 'handshake' as const,
          offsetClass: 'dk:mt-19',
        },
        {
          title: 'Long-term sustainability',
          description:
            'We seek to generate capacities that endure over time and do not depend on external interventions.',
          icon: 'sustainability' as const,
          offsetClass: '',
        },
      ],
    },
    team: {
      backgroundWord: 'TEAM',
      titleLine1: 'THE TEAM',
      titleLine2: 'BEHIND THE INITIATIVE',
      label: 'THE TEAM BEHIND THE INITIATIVE',
      description:
        'A team that believes in the talent of the Andes and works to turn it into real opportunities.',
      members: [
        {
          name: 'Daniel Yupanqui',
          role: 'Founder and director',
          imageSrc: '/about-assets/team/team-1.png',
          imageAlt: 'Portrait of Daniel Yupanqui',
          offsetClass: 'dk:pt-20',
        },
        {
          name: 'Cecilia Núñez',
          role: 'Operations manager',
          imageSrc: '/about-assets/team/team-2.png',
          imageAlt: 'Portrait of Cecilia Núñez',
          offsetClass: '',
        },
        {
          name: 'Ruth Arce',
          role: 'Project developer',
          imageSrc: '/about-assets/team/team-3.png',
          imageAlt: 'Portrait of Ruth Arce',
          offsetClass: 'dk:pt-20',
        },
        {
          name: 'Marcelo Luna',
          role: 'Designer',
          imageSrc: '/about-assets/team/team-4.png',
          imageAlt: 'Portrait of Marcelo Luna',
          offsetClass: '',
        },
      ],
      slider: {
        current: '01',
        total: '03',
        prevAriaLabel: 'Previous',
        nextAriaLabel: 'Next',
      },
    },
  },

  programsPage: {
    meta: {
      title: 'Programs | Andean Roots Initiative',
      description:
        'Discover our strategic programs to drive education, innovation and market access in Andean communities.',
    },
    hero: {
      backgroundImageSrc: '/programs-assets/programs-hero.png',
      backgroundImageAlt: 'Andean communities at a cultural event',
      title: 'Our programs',
      breadcrumbAriaLabel: 'Breadcrumb',
      breadcrumb: [
        { label: 'Home', slug: 'Home' },
        { label: 'Programs', slug: 'programs', current: true },
      ],
    },
    intro: {
      titleLine1: 'BIG',
      titleLine2: 'CHALLENGES, ',
      titleAside: 'no problem',
      titleHave: 'we have',
      titleLine3: 'EVEN BIGGER',
      titleLine4: 'IDEAS',
      descriptionLead:
        'At Andean Roots Initiative we design programs that respond directly to the needs of Andean communities.  ',
      descriptionMutedA: 'Through education, technology and productive development',
      descriptionMiddle: ', we seek to close gaps and generate sustainable opportunities ',
      descriptionMutedB: 'that emerge from the local context itself',
      descriptionEnd: '.',
      stats: [
        { value: '300+', label: 'beneficiaries' },
        { value: '5+', label: 'Communities Articulated' },
        { value: '3', label: 'Active programs' },
      ],
    },
    catalog: {
      sectionId: 'programs-catalog',
      location: 'Cusco, Peru',
      statusLabel: 'Active',
      ctaText: 'LEARN MORE',
      items: [
        {
          title: 'Andean Future Lab',
          imageSrc: '/home-assets/Programs/andean-future-lab-img.png',
          imageAlt: 'Youth participating in a working session',
          href: '#andean-future-lab',
          description:
            'We empower Andean youth with STEAM, artificial intelligence and critical thinking skills, closing technological gaps in rural areas.',
        },
        {
          title: 'Andean Makers Program',
          imageSrc: '/home-assets/Programs/andean-makers-program-img.png',
          imageAlt: 'Weaving and artisanal production program',
          href: '#andean-makers-program',
          description:
            'We strengthen the competitiveness of artisans and producers with design innovation, premium quality control and cultural branding.',
        },
        {
          title: 'Andean Market Access',
          imageSrc: '/home-assets/Programs/andean-market-access-img.png',
          imageAlt: 'Commercial alliance for market access',
          href: '#andean-market-access',
          description:
            'We articulate connections with high-value markets, trade fairs and fair trade to scale Andean ventures.',
        },
      ],
    },
    cta: {
      title: "Let's transform the Andean territory together",
      description:
        'Join us as a strategic ally and help us connect the talent of our communities with the opportunities of the global economy.',
      ctaText: 'BE AN ALLY',
      ctaSlug: 'contact',
      backgroundVectorSrc: '/home-assets/Numbers/vector.png',
    },
  },

  contactPage: {
    meta: {
      title: 'Contact | Andean Roots Initiative',
      description:
        'Write to us for alliances, volunteering or questions about programs. We respond with clarity and speed.',
    },
    hero: {
      backgroundImageSrc: '/contact-assets/Hero/contact-hero.png',
      backgroundImageAlt: 'Andean landscape and mountain community',
      title: "Let's work together",
      breadcrumbAriaLabel: 'Breadcrumb',
      breadcrumb: [
        { label: 'Home', slug: 'Home' },
        { label: 'Contact', slug: 'contact', current: true },
      ],
    },
    impact: {
      line1: 'Help us build',
      line2: 'Opportunities',
      line3: 'where they are needed most',
      line4: 'Now',
      description:
        'If you seek to generate impact, explore strategic collaborations or support the development of new projects, this is the starting point. Let’s talk.',
    },
    channels: {
      sectionId: 'canales',
      columns: [
        {
          kind: 'phone' as const,
          title: 'Call and WhatsApp',
          lines: [
            { text: '+51 984 000 000', href: 'tel:+51984000000' },
            { text: 'WhatsApp', href: 'https://wa.me/51984000000' },
          ],
        },
        {
          kind: 'hours' as const,
          title: 'Business hours',
          lines: [{ text: 'Monday to Friday: 9:00 – 18:00' }, { text: 'Saturday: 9:00 – 13:00' }],
        },
        {
          kind: 'email' as const,
          title: 'Write to us',
          lines: [
            {
              text: 'hola@andeanrootsinitiative.org',
              href: 'mailto:hola@andeanrootsinitiative.org',
            },
          ],
        },
      ],
    },
    form: {
      sectionId: 'contacto-form',
      title: 'Send Us a Message',
      fullNameLabel: 'Full Name',
      fullNamePlaceholder: 'Enter your full name',
      emailLabel: 'Email',
      emailPlaceholder: 'Enter your email',
      phoneLabel: 'Phone Number',
      phonePlaceholder: 'Enter your Phone Number',
      messageLabel: 'Message',
      messagePlaceholder: 'Type your message here',
      submitLabel: 'Send Message',
      sendingLabel: 'Sending…',
      successMessage:
        'Thank you for reaching out! Your message has been sent. We will get back to you soon.',
      errorMessage: 'We could not send the message. Try again or use email or phone directly.',
      imageSrc: '/contact-assets/form/contact-form.jpg',
      imageAlt: 'Andean artisans working with colorful yarn',
      phone: '+51 943 223 123',
      phoneHref: 'tel:+51943223123',
      email: 'hola@andeanrootsinitiative.org',
      emailHref: 'mailto:hola@andeanrootsinitiative.org',
      privacyNotice: 'By submitting this form you accept our',
      privacyNoticeLink: 'Privacy policy',
    },
    faq: {
      titleTop: 'Have questions?',
      titleBottom: "We're here to help",
      ctaText: 'Ask a question',
      sideImageSrc: '/about-assets/enfoque/enfoque-1.png',
      sideImageAlt: 'Local team in community activity',
      items: [
        {
          q: 'Can I request a talk or workshop?',
          a: 'Yes. Indicate city or country, audience, tentative date and event objective.',
        },
        {
          q: 'Do you accept donations or sponsorship?',
          a: 'Yes. Tell us the approximate amount, the type of support and whether you seek visibility or silent impact.',
        },
        {
          q: 'Do you respond in English?',
          a: 'Yes. Write to us in the language you prefer (ES/EN).',
        },
        {
          q: 'What information should I include?',
          a: 'Context, deadline, budget (if applicable) and the result you seek.',
        },
        {
          q: "What is Andean Roots' goal?",
          a: 'To strengthen Andean communities through education, innovation and access to sustainable and measurable opportunities.',
        },
        {
          q: 'What projects are in development?',
          a: 'We currently work on projects in education, innovation and access to sustainable and measurable opportunities.',
        },
      ],
    },
    quote: {
      quote:
        'We believe that territorial change begins with honest conversations, clear alliances and actions that respect the identity of each community.',
      attributionName: 'Daniel Yupanqui',
      attributionRole: 'Founder',
      portraitSrc: '/about-assets/team/team-1.png',
      portraitAlt: 'Portrait of Daniel Yupanqui',
    },
  },

  termsPage: {
    meta: {
      title: 'Terms and Conditions | Andean Roots Initiative',
      description:
        'Read the terms and conditions of use for the Andean Roots Initiative website, including donation policy, data protection, and intellectual property.',
    },
    hero: {
      title: 'Terms and Conditions',
      backgroundImageSrc: '/about-assets/hero/hero-img.png',
      backgroundImageAlt: 'Andean community in rural landscape',
      breadcrumbAriaLabel: 'Breadcrumb navigation',
      breadcrumb: [
        { label: 'Home', slug: 'Home' },
        { label: 'Terms and Conditions', slug: 'terms', current: true },
      ],
    },
    content: {
      lastUpdated: 'Last updated: April 23, 2026',
      intro:
        'By accessing and using the Andean Roots Initiative website, you agree to be bound by these Terms and Conditions of Use. If you do not agree with any of these terms, please refrain from using the site.',
      sections: [
        {
          number: '01',
          title: 'About the Organization',
          paragraphs: [
            'Andean Roots Initiative is a non-profit organization based in Cusco, Peru, committed to strengthening Andean communities through quality education, technological innovation, and access to sustainable economic opportunities.',
            'The website is operated and managed by Andean Roots Initiative. Its content is purely informational and does not constitute legal, financial, or any other type of advice.',
          ],
        },
        {
          number: '02',
          title: 'Purpose of the Website',
          paragraphs: [
            "The website aims to provide information about the organization's programs, projects, and initiatives; facilitate contact between the community and Andean Roots Initiative; enable voluntary donations to fund programs; and share the impact and results of our work.",
          ],
          items: [
            "Provide information about the organization's programs, projects, and initiatives.",
            'Facilitate contact between the community and Andean Roots Initiative.',
            'Enable voluntary donations to fund programs.',
            'Share the impact and results of our work.',
          ],
        },
        {
          number: '03',
          title: 'Intellectual Property',
          paragraphs: [
            'All content published on the site —including, without limitation, texts, images, photographs, videos, logos, trademarks, designs, source code, and audiovisual material— is the property of Andean Roots Initiative or its respective rights holders, and is protected by the intellectual property laws in force in the Republic of Peru.',
            'Reproduction, distribution, modification, public transmission, or any other use of such content without prior written authorization from Andean Roots Initiative is prohibited, except as expressly permitted by applicable law.',
          ],
        },
        {
          number: '04',
          title: 'Permitted Use and User Conduct',
          paragraphs: [
            'Users agree to use the site lawfully and in good faith, refraining from any activity that may damage, disable, or impair the site or interfere with its normal operation.',
          ],
          items: [
            'Use the site lawfully and in good faith.',
            'Refrain from activities that may damage or impair the site.',
            'Not submit false, misleading, or third-party rights-infringing data.',
            'Not attempt to gain unauthorized access to systems or databases related to the site.',
          ],
        },
        {
          number: '05',
          title: 'Donations',
          paragraphs: [
            'Donations made through the site are voluntary and, as a general rule, non-refundable, except in cases of verified technical errors or duplicate charges. They are processed securely through PayPal, in US dollars (USD); Andean Roots Initiative never receives or stores your card or bank details.',
            "The receipt for your donation is sent by PayPal to the email linked to your PayPal account; the site does not send its own acknowledgment. Funds received are exclusively allocated to financing the organization's programs and operations. For questions about a donation, write to us at hola@andeanrootsinitiative.org.",
          ],
        },
        {
          number: '06',
          title: 'Communications and Contact Form',
          paragraphs: [
            'The data you send us through the contact form is used only to reply to your inquiry. We do not sell it or share it with third parties for their own purposes: it only passes through the providers we need to operate, such as the email delivery service that brings us your messages, as detailed in the Privacy policy.',
            'By submitting the form, you agree that Andean Roots Initiative may contact you at the email address you provided in order to handle your request.',
          ],
        },
        {
          number: '07',
          title: 'Personal Data Protection',
          paragraphs: [
            'In accordance with Law No. 29733, the Peruvian Personal Data Protection Law, and its Regulations approved by Supreme Decree No. 016-2024-JUS, Andean Roots Initiative informs you that the personal data you voluntarily provide —such as your name, email address and phone number— is incorporated into a database owned by the organization.',
            'It is processed only to reply to your inquiries and manage your donations. You may exercise your rights of access, rectification, cancellation, objection and withdrawal of consent by writing to hola@andeanrootsinitiative.org.',
          ],
          link: { label: 'Read our Privacy policy', slug: 'privacy' },
        },
        {
          number: '08',
          title: 'Cookies',
          paragraphs: [
            'The site does not use advertising, traffic analytics or tracking cookies. It only stores one temporary technical value in your browser, the menu state while you move between pages, which is cleared when you close the tab.',
            'If you open the donation form, PayPal’s payment service is loaded, and it uses its own cookies to process the payment securely, under its own privacy policy. You can set your browser to block cookies, although this may prevent you from completing a donation.',
          ],
        },
        {
          number: '09',
          title: 'Third-Party Links',
          paragraphs: [
            'The site may include hyperlinks to third-party websites. Andean Roots Initiative does not control and is not responsible for the content, privacy policies, or practices of such external sites, and their inclusion does not imply recommendation or endorsement of any kind.',
          ],
        },
        {
          number: '10',
          title: 'Limitation of Liability',
          paragraphs: [
            'Andean Roots Initiative does not guarantee the availability, continuity, or infallibility of the site and, to the extent permitted by applicable law, shall not be liable for technical interruptions or errors in accessing the site, damage caused by computer viruses or other harmful technological elements, the content of linked websites, or misuse of the site by third parties.',
          ],
        },
        {
          number: '11',
          title: 'Modifications',
          paragraphs: [
            'Andean Roots Initiative reserves the right to update or modify these Terms at any time without prior notice. The current version will always be available on this page. Continued use of the site after changes are published implies acceptance of the new Terms.',
          ],
        },
        {
          number: '12',
          title: 'Governing Law and Jurisdiction',
          paragraphs: [
            'These Terms are governed by and interpreted in accordance with the laws of the Republic of Peru. For any disputes arising from their application, the parties submit to the jurisdiction of the competent courts of the city of Cusco, expressly waiving any other jurisdiction that may apply.',
          ],
        },
        {
          number: '13',
          title: 'Contact',
          paragraphs: [
            'For any questions or clarifications regarding these Terms, you may contact us at:',
          ],
          items: [
            'Email: hola@andeanrootsinitiative.org',
            'Address: Cusco, Peru',
            'Phone: +51 984 000 000',
          ],
        },
      ],
    },
  },

  privacyPage: {
    meta: {
      title: 'Privacy Policy | Andean Roots Initiative',
      description:
        'How Andean Roots Initiative collects, uses and protects your personal data, and how to exercise your rights.',
    },
    hero: {
      title: 'Privacy Policy',
      backgroundImageSrc: '/about-assets/hero/hero-img.png',
      backgroundImageAlt: 'Andean community in rural landscape',
      breadcrumbAriaLabel: 'Breadcrumb navigation',
      breadcrumb: [
        { label: 'Home', slug: 'Home' },
        { label: 'Privacy Policy', slug: 'privacy', current: true },
      ],
    },
    content: {
      lastUpdated: 'Last updated: December 14, 2026',
      intro:
        'Your trust is part of our roots. This policy explains what personal data we collect when you visit our site, write to us or make a donation, what we use it for and how you can exercise your rights.',
      sections: [
        {
          number: '01',
          title: 'Data controller',
          paragraphs: [
            'The controller of your personal data is Andean Roots Initiative, a non-profit organization based in Cusco, Peru. For any privacy matter you can write to us at hola@andeanrootsinitiative.org.',
          ],
        },
        {
          number: '02',
          title: 'What data we collect',
          paragraphs: ['We only collect the data you give us or that the site needs to work:'],
          items: [
            'Contact form: name, email, phone (optional), topic of your inquiry and your message.',
            'Donations: PayPal processes the payment. We may receive your name, email and the amount donated, but never your card or bank details.',
            'Technical data: IP address, browser type and server logs, used only for security and to keep the site running.',
          ],
        },
        {
          number: '03',
          title: 'What we use your data for',
          paragraphs: ['We process your data only for these purposes:'],
          items: [
            'Replying to your inquiries and following up on your request.',
            'Managing your donations and answering your questions about them.',
            'Protecting the site against spam, fraud or unauthorized access.',
          ],
        },
        {
          number: '04',
          title: 'Legal basis',
          paragraphs: [
            'We process your data in accordance with Peruvian Law No. 29733, the Personal Data Protection Law, and its Regulations. The basis for processing is your consent when you submit the form or make a donation, handling the relationship you start with us, and compliance with legal, accounting and tax obligations.',
          ],
        },
        {
          number: '05',
          title: 'Who we share it with',
          paragraphs: [
            'We do not sell, rent or give away your personal data. It is only shared with the providers we need to operate, and only to the extent strictly necessary:',
          ],
          items: [
            'Website hosting (cloud servers).',
            'An email delivery service that brings us the messages sent through the form.',
            'PayPal, for secure donation processing.',
          ],
        },
        {
          number: '06',
          title: 'International transfers',
          paragraphs: [
            'Some of these providers may store or process data outside Peru, for example in the United States. In those cases we require them to have adequate security measures and to process the data only to provide their service to us.',
          ],
        },
        {
          number: '07',
          title: 'How long we keep it',
          paragraphs: [
            'We keep contact messages for as long as needed to handle your request and for up to two years. Donation-related data is kept for the period required by accounting and tax rules. After that, we delete or anonymize it.',
          ],
        },
        {
          number: '08',
          title: 'Your rights',
          paragraphs: [
            'As the owner of your data you can exercise the following rights at any time, free of charge, by writing to hola@andeanrootsinitiative.org:',
          ],
          items: [
            'Access: know what data of yours we hold and how we use it.',
            'Rectification: correct inaccurate or incomplete data.',
            'Erasure: ask us to delete your data.',
            'Objection: object to a specific use of your data.',
            'Withdrawal: withdraw the consent you gave us.',
          ],
        },
        {
          number: '09',
          title: 'Cookies and local storage',
          paragraphs: [
            'We do not use advertising, analytics or tracking cookies. The site only stores one temporary technical value in your browser, the menu state while you navigate, which is cleared when you close the tab.',
            'If you open the donation form, PayPal loads its payment service, which uses its own cookies under its privacy policy. You can block cookies in your browser settings, although this may prevent you from completing a donation.',
          ],
        },
        {
          number: '10',
          title: 'Security',
          paragraphs: [
            'We protect your data with an encrypted connection (HTTPS), filters against automated messages and restricted access to the information. No system is infallible, but we review these measures regularly.',
          ],
        },
        {
          number: '11',
          title: 'Minors',
          paragraphs: [
            'Our site is not aimed at children under 14 and we do not knowingly collect their data. If you believe a minor has sent us personal information, write to us and we will delete it.',
          ],
        },
        {
          number: '12',
          title: 'Changes to this policy',
          paragraphs: [
            'We may update this policy to reflect changes in our practices or in the law. The current version, with its update date, will always be published on this page.',
          ],
        },
        {
          number: '13',
          title: 'Contact',
          paragraphs: ['If you have questions about this policy or your data, contact us:'],
          items: ['Email: hola@andeanrootsinitiative.org', 'Address: Cusco, Peru'],
        },
      ],
    },
  },
};

export default en;
