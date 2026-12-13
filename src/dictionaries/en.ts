export interface TeamFullProfile {
  summary: string;
  education: string[];
  languages: string[];
  expertise: string[];
  experience: {
    org: string;
    title: string;
    meta: string;
    bullets: string[];
  }[];
  achievements: string[];
  boardFocus?: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  entity: string;
  image: string;
  shortHighlight: string;
  shortBio: string;
  fullProfile: TeamFullProfile | null;
}

export interface PartnerItem {
  id: string;
  name: string;
  country: string;
  logo: string | null;
  focus: string;
  capability: string;
  technology: string;
  credentials: string;
}

export const en = {
  lang: "en" as "en" | "ar",
  dir: "ltr" as "ltr" | "rtl",
  brand: {
    gph: "Green Planet Holding",
    oxara: "Oxara Planet Ltd.",
    combined: "Green Planet Holding & Oxara Planet Ltd.",
    location: "Riyadh, Kingdom of Saudi Arabia",
    website: "www.greenplanet.com.sa",
    email: "km@greenplanet.com.sa",
  },
  nav: {
    home: "Home",
    about: "About",
    services: "Services",
    team: "Team",
    partners: "Partners",
    contact: "Contact",
    cta: "Talk to Our Team",
    switchLang: "AR",
    switchLangLabel: "العربية",
    menuOpen: "Open menu",
    menuClose: "Close menu",
  },
  meta: {
    home: {
      title: "Green Planet Holding & Oxara Planet Ltd. | Developing Waste & Environmental Projects",
      description:
        "We develop, finance and deliver waste management projects in Saudi Arabia and the GCC.",
    },
    about: {
      title: "About Us | Green Planet Holding & Oxara Planet Ltd.",
      description:
        "Saudi-led, Saudi-managed group connecting capital, technology and expertise to deliver lasting economic and environmental value across Saudi Arabia & GCC.",
    },
    services: {
      title: "What We Do & Services | Green Planet Holding & Oxara Planet Ltd.",
      description:
        "Environmental and waste projects, industrial and real estate projects, deal structuring, financial advisory, investor relations, and consultancy.",
    },
    team: {
      title: "Leadership Team | Green Planet Holding & Oxara Planet Ltd.",
      description:
        "75+ years of combined leadership experience across banking, engineering, government and industry.",
    },
    partners: {
      title: "Technology Partners & Sectors | Green Planet Holding & Oxara Planet Ltd.",
      description:
        "Proven international technologies and delivery capabilities from CUCDE, CPG, ENCINA, ARTI, and BHS.",
    },
    contact: {
      title: "Contact Us | Green Planet Holding & Oxara Planet Ltd.",
      description:
        "Connect with Green Planet Holding & Oxara Planet Ltd. in Riyadh for waste management, environmental, and infrastructure projects.",
    },
  },
  home: {
    hero: {
      eyebrow: "Green Planet Holding · Oxara Planet Ltd. · Riyadh",
      headline: "Developing Waste & Environmental Projects.",
      subheadline:
        "We develop, finance and deliver waste management projects in Saudi Arabia and the GCC.",
      primaryCta: "Explore Our Services",
      secondaryCta: "Talk to Our Team",
    },
    stats: [
      {
        value: "75+",
        label: "Years of combined leadership experience",
      },
      {
        value: "SAR 20B",
        label: "Municipal contracts overseen by our team",
      },
      {
        value: "350+",
        label: "Landfill and dumpsite sites managed",
      },
      {
        value: "5",
        label: "International technology partners (USA, China, Singapore)",
      },
    ],
    intro: {
      eyebrow: "Who We Are",
      title: "One team, from opportunity to delivery",
      description:
        "Green Planet Holding sources equity and funding, structures ventures, and holds long-term equity. Our engineering team evaluates technologies, runs due diligence and manages delivery.",
      learnMore: "About Our Group",
      entities: [
        {
          name: "Green Planet Holding",
          role: "Equity, Structuring & Ventures",
          description:
            "Sources equity and funding, structures ventures, and holds long-term equity across waste management and environmental projects.",
        },
        {
          name: "Oxara Planet Ltd.",
          role: "Engineering, Due Diligence & Delivery",
          description:
            "Evaluates technologies, runs technical-commercial due diligence, and manages project delivery through handover.",
        },
      ],
      pillars: [
        {
          title: "Local Expertise",
          description:
            "Deep knowledge of Saudi Arabia's municipal and environmental sectors: regulation, market dynamics, and operational challenges.",
        },
        {
          title: "Global Partnerships",
          description:
            "A network of regional and international partners, technology providers and industry experts in waste, sustainability and infrastructure.",
        },
        {
          title: "Sustainable Impact",
          description:
            "Local knowledge and global capability to develop innovative projects and sustainable solutions aligned with Saudi Vision 2030.",
        },
      ],
    },
    saudiOpportunity: {
      eyebrow: "Saudi Vision 2030 & MWAN",
      title: "The Saudi Opportunity",
      subtitle:
        "Saudi Arabia will turn waste from a costly disposal burden into a lucrative private-sector investment market.",
      metrics: [
        {
          value: "110m+ t",
          label: "of waste generated in the Kingdom every year",
        },
        {
          value: "90%",
          label: "of all waste to be diverted from landfill by 2040",
        },
        {
          value: "SAR 420b",
          label: "in investment opportunities for the private sector by 2040",
        },
        {
          value: "230+",
          label: "landfills in operation today, many not engineered",
        },
      ],
      targetsHeading: "2035 Landfill Diversion Targets by Waste Stream",
      targets: [
        {
          value: "81%",
          percent: 81,
          stream: "Municipal Solid Waste",
          description: "of municipal solid waste recycled; the rest goes to waste-to-energy",
        },
        {
          value: "85%",
          percent: 85,
          stream: "Industrial Hazardous Waste",
          description: "of industrial hazardous waste diverted from landfill",
        },
        {
          value: "57%",
          percent: 57,
          stream: "Construction & Demolition",
          description: "of construction and demolition waste diverted from landfill",
        },
      ],
      mwanNote:
        "In 2026, MWAN launched 27 investment opportunities to build and run 33 waste facilities, worth over SAR 2 billion.",
      source: "Sources: U.S. Dept. of Commerce; MWAN (Arab News, Ajel 2026); Invest Saudi.",
    },
    globalTrends: {
      eyebrow: "Global Market Context",
      title: "Global Market Trends",
      subtitle:
        "Waste volumes and costs are rising worldwide. New mandates create demand for recovered materials and circular fuels.",
      stats: [
        {
          value: "2.1b → 3.8b tonnes",
          description: "Municipal solid waste generated worldwide, 2023 to 2050 (UNEP).",
        },
        {
          value: "USD 640b/year",
          description: "Global cost of waste by 2050 without urgent action, up from USD 361B in 2020 (UNEP).",
        },
        {
          value: "USD 37b → 52b",
          description: "Global waste-to-energy market, 2025 to 2034. Asia-Pacific holds 48% (Fortune Business Insights).",
        },
        {
          value: "2% → 70%",
          description: "EU mandate for sustainable aviation fuel, 2025 to 2050, with 6% in 2030 and 20% in 2035 (EASA).",
        },
        {
          value: "1 billion+",
          description: "End-of-life tires are discarded every year: feedstock for diesel, steel and recovered carbon black.",
        },
      ],
      source:
        "Sources: UNEP Global Waste Management Outlook 2024; Fortune Business Insights; EASA; University of Michigan Erb Institute.",
    },
    servicesPreview: {
      eyebrow: "What We Do",
      title: "Six Connected Capabilities",
      subtitle:
        "Clients can engage us for a single mandate, or for the full journey from initial concept to financial close and delivery.",
      cta: "View All Services & Solutions",
    },
    process: {
      eyebrow: "How We Work",
      title: "From Opportunity to Signed Deal",
      subtitle:
        "A disciplined six-stage lifecycle designed to de-risk complex projects for investors, regulators, and project owners.",
      cta: "Explore Our Process",
      steps: [
        {
          step: "01",
          title: "Originate",
          description: "Identify and screen opportunities with real demand",
        },
        {
          step: "02",
          title: "Assess",
          description: "Test technical, commercial and regulatory feasibility",
        },
        {
          step: "03",
          title: "Structure",
          description: "Design the deal, partnership and financing",
        },
        {
          step: "04",
          title: "Raise",
          description: "Present the case and secure capital commitments",
        },
        {
          step: "05",
          title: "Close",
          description: "Negotiate terms through financial close",
        },
        {
          step: "06",
          title: "Deliver",
          description: "Manage execution and report through handover",
        },
      ],
    },
    partnersPreview: {
      eyebrow: "Technology Partners",
      title: "Our Technology Partners",
      subtitle:
        "Proven international technologies and delivery capabilities from the United States, China, and Singapore connected with Saudi and GCC opportunities.",
      cta: "Explore Partners & Sectors",
    },
    ctaBanner: {
      title: "Have a Project or an Investment in Mind?",
      description:
        "Whether you are an investor looking for opportunities in Saudi Arabia, or a project owner looking for capital and a delivery partner, our team is ready to help.",
      primaryCta: "Talk to Our Team",
      secondaryCta: "Meet Our Leadership",
    },
  },
  about: {
    eyebrow: "Who We Are",
    title: "Saudi-Led. Globally Connected. Built to Deliver.",
    lead: "One team, from opportunity to delivery — turning sound ideas into bankable, delivered environmental and infrastructure projects.",
    storyParagraphs: [
      "Green Planet Holding sources equity and funding, structures ventures, and holds long-term equity. Oxara Planet Ltd. and our engineering team evaluate technologies, run due diligence and manage delivery.",
      "Our strength is our people: decades of senior experience across finance, engineering, government regulation, construction and industrial operations. That cross-sector depth lets us see a project the way every stakeholder sees it — the investor, the regulator, the engineer and the operator.",
    ],
    entitiesHeading: "Two Complementary Entities",
    entities: [
      {
        name: "Green Planet Holding",
        subtitle: "Equity, Structuring & Ventures",
        points: [
          "Sources equity and funding, structures ventures, and holds long-term equity",
          "Originates environmental, waste, industrial, and real estate opportunities",
          "Structures joint ventures, capital raises, and institutional investor partnerships",
          "Advances international technology alliances across the USA, Europe, and Asia",
        ],
      },
      {
        name: "Oxara Planet Ltd.",
        subtitle: "Engineering, Due Diligence & Delivery",
        points: [
          "Evaluates technologies and runs technical-commercial due diligence",
          "Optimizes feasibility, regulatory compliance, and performance-based contracting",
          "Oversees EPC coordination, plant licensing, and operational readiness",
          "Manages project execution and reporting through handover",
        ],
      },
    ],
    vision: {
      label: "Our Vision",
      text: "To be among the region's trusted partners for projects creating lasting economic and environmental value.",
    },
    mission: {
      label: "Our Mission",
      text: "To connect capital, technology and expertise, turning sound ideas into projects that deliver returns and progress for Saudi Arabia & GCC.",
    },
    whyUs: {
      eyebrow: "Our Advantage",
      title: "Why Green Planet & Oxara",
      pillars: [
        {
          title: "Saudi Leadership",
          description: "Local management that knows municipal and environmental regulations",
        },
        {
          title: "Global Partnerships",
          description:
            "Financial ties in KSA, the US, Europe, and Asia; US, China, and Singapore technology partners",
        },
        {
          title: "Feasibility to Financial Close",
          description: "Capital, due diligence, and local execution",
        },
        {
          title: "Leadership Track Record",
          description: "Executives held leading roles at Aramco, Citicorp, Deutsche Bank, MoMAH, Veolia",
        },
      ],
    },
    coreCapabilities: {
      eyebrow: "Core Capabilities",
      title: "Core Capabilities",
      subtitle:
        "Integrated municipal, environmental, regulatory, and investment capabilities built for Saudi Arabia and the GCC.",
      items: [
        "Municipal & environmental sector expertise",
        "Waste management & circular economy solutions",
        "Infrastructure & environmental project development",
        "Environmental & regulatory expertise",
        "Regional & international partnerships",
        "Technology transfer & localization",
        "Investment opportunity identification & project development",
      ],
      vision2030Callout: "Aligned with Saudi Vision 2030",
    },
    trackRecord: {
      eyebrow: "Institutional Pedigree",
      title: "Leadership Track Record Across Global Institutions",
      subtitle:
        "Our executive team brings decades of senior leadership and hands-on delivery across world-class financial, energy, engineering, and municipal institutions.",
      institutions: [
        "Saudi Aramco",
        "Citicorp",
        "SAMBA",
        "Deutsche Bank",
        "State Street Global Advisors",
        "Ministry of Municipalities and Housing (MoMAH)",
        "Veolia",
      ],
    },
  },
  services: {
    eyebrow: "What We Do",
    title: "Integrated Advisory, Structuring & Delivery",
    subtitle:
      "We offer six connected services. Clients can engage us for one mandate, or for the full journey from idea to financial close and delivery.",
    coreServices: [
      {
        id: "waste-transformation",
        number: "01",
        title: "Environmental & Waste Projects",
        summary: "Waste-to-energy, sustainable fuels, chemicals, and recyclable materials.",
        description:
          "Technology selection with our partners, feasibility, licensing support, EPC coordination and plant start-up — converting waste into energy, sustainable fuels, chemicals, and recyclable materials.",
      },
      {
        id: "mega-projects",
        number: "02",
        title: "Industrial & Real Estate Projects",
        summary: "Develop and manage large plants, infrastructure and developments.",
        description:
          "Feasibility, partner and contractor selection, and project management to time and budget across large-scale industrial plants, infrastructure, and real estate developments.",
      },
      {
        id: "deal-structuring",
        number: "03",
        title: "Deal Structuring & Negotiation",
        summary: "JVs, acquisitions, BOT and PPP.",
        description:
          "JV, acquisition, BOT and PPP structures, term sheets and negotiation through signature and financial close.",
      },
      {
        id: "financial-advisory",
        number: "04",
        title: "Financial Advisory & Capital Raising",
        summary: "Financial models, debt and equity, project and Islamic finance.",
        description:
          "Financial models; project, asset-based and Islamic finance; and debt and equity raising — drawing on senior banking and asset management experience.",
      },
      {
        id: "investor-relations",
        number: "05",
        title: "Investor Relations",
        summary: "Investment cases, investor presentations and ongoing reporting.",
        description:
          "Investment cases, investor presentations and regular reporting for local and international investors across the life of the project.",
      },
      {
        id: "consultancy",
        number: "06",
        title: "Consultancy",
        summary: "Market entry, feasibility studies, business plans and KPI frameworks.",
        description:
          "Market entry, feasibility studies, business plans, policy and KPI frameworks, and performance-based contracting for government bodies and international entrants.",
      },
    ],
    whatWeDeliver: {
      eyebrow: "Delivery Scope",
      title: "What We Deliver",
      subtitle:
        "Clear deliverables and client alignment across every mandate we undertake.",
      columns: {
        service: "Service",
        deliver: "What we deliver",
        clients: "Typical clients",
      },
      rows: [
        {
          service: "Environmental & Waste Projects",
          deliver:
            "Technology selection with our partners, feasibility, licensing support, EPC coordination and plant start-up",
          clients: "Municipalities, industrial groups, developers",
        },
        {
          service: "Industrial & Real Estate Projects",
          deliver:
            "Feasibility, partner and contractor selection, project management to time and budget",
          clients: "Developers, investors, industrial owners",
        },
        {
          service: "Deal Structuring & Negotiation",
          deliver:
            "JV, acquisition, BOT and PPP structures, term sheets and negotiation through signature",
          clients: "Investors, technology partners, government entities",
        },
        {
          service: "Financial Advisory & Funding",
          deliver:
            "Financial models; project, asset-based and Islamic finance; debt and equity raising",
          clients: "Project owners and sponsors",
        },
        {
          service: "Investor Relations",
          deliver:
            "Investment cases, investor presentations and regular reporting for the life of the project",
          clients: "Local and international investors",
        },
        {
          service: "Consultancy",
          deliver:
            "Market entry, feasibility studies, business plans, policy and KPI frameworks, performance-based contracting",
          clients: "Government bodies, international companies entering KSA",
        },
      ],
    },
    wastePortfolio: {
      eyebrow: "Circular Economy Deep-Dive",
      title: "Waste-to-Value Solutions",
      subtitle:
        "Waste streams are converted into power, fuels, recyclable materials, and chemicals.",
      solutions: [
        {
          title: "Landfill Elimination & Land Remediation",
          description: "Clear active or legacy landfills and restore the land for reuse.",
          tag: "Land Rehabilitation",
          partner: "Partner: CUCDE",
        },
        {
          title: "Municipal Solid Waste to Energy",
          description: "Power and heat from household waste, including BOT plants.",
          tag: "Waste-to-Energy",
          partner: "Partner: CUCDE · CPG",
        },
        {
          title: "Waste Tires to Diesel & Carbon Black",
          description: "Thermal recovery of end-of-life tires.",
          tag: "Resource Recovery",
          partner: "Partner: ARTI",
        },
        {
          title: "Organic Waste to Aviation Fuel",
          description: "Drop-in sustainable aviation fuel from organic waste.",
          tag: "Sustainable Fuels",
          partner: "Partner: ARTI",
        },
        {
          title: "Sewage Sludge to Fuels & Chemicals",
          description: "Aviation fuel, industrial oils, fuels and chemicals from sludge.",
          tag: "Sludge Valorization",
          partner: "Partner: ARTI",
        },
        {
          title: "Material Recovery Facilities",
          description: "Automated sorting, plastic recovery and anaerobic digestion.",
          tag: "Sorting & AD",
          partner: "Partner: BHS · ENCINA",
        },
        {
          title: "Sewage Treatment (EPC)",
          description: "Engineering, procurement and construction for treatment plants.",
          tag: "Water & EPC",
          partner: null as string | null,
        },
        {
          title: "Agricultural Waste to Power & Cooling",
          description: "Power, district cooling and biofuels from agro-waste.",
          tag: "Agro-Energy",
          partner: "Partner: ARTI",
        },
      ],
      outputsLabel: "Recovered Resource Value",
      outputs: [
        "Power & Cooling",
        "Sustainable Fuels (SAF & Diesel)",
        "Recovered Materials & Polyolefins",
        "Aromatic Chemicals & Carbon Black",
      ],
    },
  },
  team: {
    eyebrow: "Our Leadership Team",
    title: "Every Discipline a Deal Needs",
    intro:
      "75+ years of combined leadership experience across banking, engineering, government and industry. This cross-disciplinary depth means we understand every side of the table — and know how to bring them together.",
    viewProfile: "View Full Profile",
    closeProfile: "Close Profile",
    modalSections: {
      summary: "Executive Summary",
      education: "Education & Credentials",
      languages: "Languages & Global Background",
      expertise: "Core Expertise",
      experience: "Career History & Responsibilities",
      achievements: "Selected Achievements",
      boardFocus: "Board Focus",
    },
    members: [
      {
        id: "kamel-mukharesh",
        name: "Kamel N. Mukharesh",
        role: "Founder, Chairman & Chief Executive Officer",
        entity: "Green Planet Holding & Oxara Planet Ltd.",
        image: "/images/kamel-mukharesh.png",
        shortHighlight: "45+ years in finance, investment and engineering",
        shortBio:
          "A business leader, financier and investor with 45+ years of experience. Senior roles at Aramco, Citicorp, SAMBA, GIC, State Street Global Advisors, Deutsche Bank and Clariden (Credit Suisse). Founded investment and operating platforms across the Middle East, Europe and the USA. B.S. Engineering (MIT), M.S. Construction Engineering & Management (Stanford).",
        fullProfile: {
          summary:
            "A seasoned business leader, financier, investor, and strategist with over 45 years of experience spanning engineering, banking and finance, private wealth, and sustainable industrial ventures. His career includes senior leadership roles at major international financial institutions and the founding of investment and operating platforms across the Middle East, Europe, and the United States.",
          education: [
            "B.S. in Engineering — Massachusetts Institute of Technology (MIT)",
            "M.S. in Construction Engineering & Management — Stanford University",
            "Executive and professional courses in corporate banking, investment banking, asset-based finance, aircraft finance, asset management, insurance, Islamic banking, and executive management",
          ],
          languages: [
            "Saudi Arabian citizen",
            "Fluent in Arabic, French, and English; working knowledge of Danish and Spanish",
            "Lived and worked in Saudi Arabia, Bahrain, Kuwait, UAE, Lebanon, Europe, and the United States",
          ],
          expertise: [
            "Strategic Investment",
            "Private Wealth & Asset Management",
            "International Joint Ventures",
            "Engineering & Project Development",
            "Industrial Transformation",
            "Sustainability & Circular Economy",
          ],
          experience: [
            {
              org: "Green Planet Holding",
              title: "Founder & Chairman",
              meta: "Riyadh | Current",
              bullets: [
                "Leads the strategic direction, investment agenda, and growth vision of the holding company.",
                "Oversees business development, partnerships, and portfolio expansion across sustainable and industrial sectors.",
                "Guides long-term value creation through structured ventures and cross-border opportunities.",
              ],
            },
            {
              org: "Oxara Planet Ltd.",
              title: "Founder & CEO",
              meta: "Riyadh | Current",
              bullets: [
                "Leads large international engineering projects and emerging opportunities.",
                "Evaluates projects, optimizes feasibility, and assesses technical-commercial fit.",
                "Supports strategic partnerships, project development, and sustainable business growth.",
              ],
            },
            {
              org: "Encina",
              title: "Managing Director & MENA Head",
              meta: "MENA | Current",
              bullets: [
                "Leads regional development of proprietary advanced technology converting polyolefin plastic waste into high-value 'green' aromatic chemicals.",
                "Supports project origination in Saudi Arabia and other global locations.",
                "Drives stakeholder engagement, market entry, and strategic partnerships.",
              ],
            },
            {
              org: "MOKA Libani (s.a.l.)",
              title: "Founder & Chairman",
              meta: "Beirut · Riyadh · Paris · Washington DC",
              bullets: [
                "Established an international platform for selective investments, acquisitions, and joint ventures.",
                "Advises and arranges unique structures and transactions for ultra-wealthy investors across banking, real estate, oil & gas, high-tech, chemicals, and agro-industrial sectors.",
              ],
            },
            {
              org: "State Street Bank · Deutsche Bank (Suisse) · Clariden M.E.",
              title: "Founder, Chairman & Managing Director",
              meta: "1993, 2000–2004+",
              bullets: [
                "Set up the Middle East regional office for State Street Global Advisors.",
                "Advised on institutional asset management, private ultra-wealth, and cross-border expansion strategies.",
                "Earlier senior roles at Saudi Aramco, Citicorp, SAMBA, and Gulf Investment Corporation (GIC).",
              ],
            },
          ],
          achievements: [
            "45+ years of cross-sector leadership across finance, engineering, and industrial strategy",
            "Founded and led multiple investment and operating platforms across MENA, Europe, and the USA",
            "Senior roles at Aramco, Citicorp, SAMBA, GIC, State Street Global Advisors, Deutsche Bank, and Clariden (Credit Suisse)",
            "Developed major international partnerships and joint ventures in Saudi Arabia and globally",
          ],
        },
      },
      {
        id: "nassmah-brooks",
        name: "Nassmah Brooks",
        role: "Director, International Projects",
        entity: "NasRon, Inc.",
        image: "/images/nassmah-brooks.png",
        shortHighlight: "40+ years in engineering, energy projects and global partnerships",
        shortBio:
          "A senior engineering and global strategy leader with 40+ years across manufacturing engineering, large-scale infrastructure and energy projects, international development, consulting, and cross-cultural advisory. Brings a board-level view linking technical execution, partnerships, and stakeholders.",
        fullProfile: {
          summary:
            "A senior engineering and global strategy leader with 40+ years across manufacturing engineering, large-scale infrastructure and energy projects, international development, consulting, and cross-cultural advisory. Brings a board-level view linking technical execution, partnerships, and stakeholders.",
          education: [
            "Boston University — Graduate, Manufacturing Engineering",
            "University of California, Berkeley — Linguistics",
            "Governor's Magnet School for Math & Science — Volunteer leader, program design",
          ],
          languages: [],
          expertise: [
            "Energy & Infrastructure Projects",
            "Global Partnerships & Ventures",
            "Engineering & Manufacturing",
            "Middle East Cultural & Linguistic Fluency",
            "Globalization & Localization",
            "Cross-Cultural Stakeholder Communication",
          ],
          experience: [
            {
              org: "BreezeLinguistics",
              title: "Founder | Cultural & Language Advisory",
              meta: "Advisory",
              bullets: [
                "Leads a consultancy in cultural and language analysis.",
                "Develops and implements globalization and localization programs.",
                "Advises organizations on Middle Eastern cultural and linguistic nuances.",
              ],
            },
            {
              org: "Nasron | RBBrooks & Associates",
              title: "Partner | Global Consulting Firms",
              meta: "International Partnerships",
              bullets: [
                "Contributes to engineering initiatives at Nasron.",
                "Drives initiatives and global collaboration at RBBrooks.",
                "Develops international partnerships across multinational ventures.",
                "Focus on strengthening U.S.–Saudi commercial collaboration.",
              ],
            },
            {
              org: "Bechtel Corporation",
              title: "Projects Management | International Projects",
              meta: "Global Infrastructure",
              bullets: [
                "Began an engineering career at Bechtel Corporation.",
                "Contributed to large-scale infrastructure projects worldwide.",
                "Built the foundation for leading complex multinational ventures.",
              ],
            },
          ],
          boardFocus: [
            "Scale-up, infrastructure & industrial partnerships",
            "U.S.–Middle East relationship building",
          ],
          achievements: [
            "40+ years of engineering & global experience",
            "Energy & infrastructure projects at Bechtel",
            "Founded the BreezeLinguistics consultancy",
            "Partner in two global consulting firms",
            "Built programs at a Governor's Magnet School",
          ],
        },
      },
      {
        id: "mohammed-alsharif",
        name: "Mohammed Alsharif",
        role: "Executive Vice President, Business Development",
        entity: "Oxara Planet Ltd.",
        image: "/images/mohammed-alsharif.png",
        shortHighlight: "Urban planning, waste management, regulation",
        shortBio:
          "An executive in business development, urban planning and waste management. Led the shift to performance-based contracts for major Saudi cities at the Ministry of Municipalities and Housing, and drove private sector participation. Former Environmental Engineer at Veolia. PMP® certified.",
        fullProfile: {
          summary:
            "A results-driven executive with extensive experience in business development, urban planning, project management, and public service delivery. Specialized in waste management, environmental services, and regulatory transformation, with a proven track record in leading strategic initiatives, developing policies and frameworks, and driving private sector participation.",
          education: [
            "Bachelor of Urban and Regional Planning — Florida Atlantic University, USA",
            "Public Management Diploma — Florida Atlantic University, USA",
            "Smart Cities Planning Courses — Université Paris V Descartes, France",
            "Certified Project Management Professional (PMP)® · Strategic Planning & Urban Development",
          ],
          languages: [],
          expertise: [
            "Business Development & Investment",
            "Waste Management & Circular Economy",
            "Urban Planning & Development",
            "Project Management & Performance",
            "Regulatory Transformation & Private Sector Participation",
            "Environmental & Sustainability Services",
          ],
          experience: [
            {
              org: "Oxara Planet Ltd.",
              title: "Executive Vice President, Business Development",
              meta: "Riyadh | Current",
              bullets: [
                "Leading business development and strategic partnerships in environmental services and circular economy.",
                "Identifying and structuring investment opportunities in waste management, resource recovery, and sustainable infrastructure.",
                "Building partnerships with government and private sector entities locally and regionally.",
              ],
            },
            {
              org: "Ministry of Municipalities and Housing (MoMAH)",
              title: "Project Manager – Solid Waste Management",
              meta: "Riyadh",
              bullets: [
                "Led the transition to Performance-Based Contracts (PBC) for waste management across major Saudi cities.",
                "Developed municipal KPIs, implementation plans, standard specifications, and a national heat map for municipal cleaning contracts.",
                "Supported the 3005 initiative for construction and demolition waste (CDW) and prepared landfill strategy & site selection reports (ISWA/MWAN).",
              ],
            },
            {
              org: "Veolia",
              title: "Environmental Engineer",
              meta: "Riyadh",
              bullets: [
                "Led end-to-end solid waste management projects from collection to landfill.",
                "Managed performance-based contracts and service optimization utilizing GIS and IoT.",
                "Coordinated with municipalities and regulators to improve service quality and compliance.",
              ],
            },
          ],
          achievements: [
            "Led the Performance-Based Contracts (PBC) transformation for major Saudi cities",
            "Built a nationwide municipal contract portfolio and GIS/IoT heat map",
            "Developed national municipal service standards, policies, and KPI frameworks",
            "Enabled private sector participation and market readiness aligned with national waste goals",
          ],
        },
      },
      {
        id: "khalid-alrasheedi",
        name: "Khalid Alrasheedi",
        role: "Executive Vice President, Project Management & Engineering",
        entity: "Oxara Planet Ltd.",
        image: "/images/khalid-alrasheedi.png",
        shortHighlight: "Civil engineering, municipal contract portfolios",
        shortBio:
          "A civil engineer and certified project manager. Oversaw SAR 20 billion in city cleaning contracts, a SAR 1 billion landfill portfolio and 350+ landfill sites at the Ministry of Municipalities and Housing. B.Sc. Civil Engineering (KFUPM). PMP® certified.",
        fullProfile: {
          summary:
            "Certified Project Manager and Civil Engineer with strong experience in project management, municipal waste management, engineering analysis, and strategic transformation. Brings practical expertise in planning, technical review, and operational development to support high-impact projects and executive decision-making.",
          education: [
            "Bachelor of Civil Engineering — King Fahd University of Petroleum and Minerals (KFUPM), Saudi Arabia",
            "Project Management Professional (PMP)® — Project Management Institute (PMI)",
          ],
          languages: [],
          expertise: [
            "Civil Engineering",
            "Project Management",
            "Waste Management",
            "Consulting Services",
            "Strategic Transformation",
            "Environmental Engineering",
          ],
          experience: [
            {
              org: "Oxara Planet Ltd.",
              title: "Executive Vice President, Project Management & Engineering",
              meta: "Riyadh | Current",
              bullets: [
                "Reviews large-scale projects from engineering, technical, and operational perspectives.",
                "Assesses international project opportunities and technical proposals.",
                "Supports executive decisions on project feasibility, delivery readiness, and strategic direction.",
              ],
            },
            {
              org: "Ministry of Municipalities and Housing (MoMAH)",
              title: "Project Manager – Solid Waste Management",
              meta: "Riyadh",
              bullets: [
                "Managed and coordinated solid municipal waste projects across the Kingdom of Saudi Arabia.",
                "Oversaw SAR 20 billion in city cleaning contracts (120+ contracts) and a SAR 1 billion landfill portfolio spanning 350+ landfills and dumpsites.",
                "Contributed to the Kingdom's solid municipal waste management strategy and national inspection & monitoring frameworks.",
              ],
            },
            {
              org: "Veolia",
              title: "Environmental Engineer",
              meta: "Riyadh",
              bullets: [
                "Provided environmental engineering support for waste management initiatives.",
                "Supported technical studies, operational analysis, and coordination for project implementation.",
              ],
            },
          ],
          achievements: [
            "Oversaw SAR 20 billion in city cleaning contracts across 120+ municipal contracts",
            "Managed a SAR 1 billion landfill contract portfolio covering 350+ landfills and dumpsites",
            "Co-authored national inspection and monitoring strategies for municipal waste services",
          ],
        },
      },
      {
        id: "moneer-khair",
        name: "Moneer Khair",
        role: "Director, Special Projects",
        entity: "Green Planet Holding",
        image: "/images/moneer-khair.png",
        shortHighlight: "30+ years in construction, automation, infrastructure",
        shortBio:
          "A business development and project management executive with 30+ years of experience in construction, industrial automation, infrastructure and e-commerce. Former General Manager of Designmark Group (UAE) and Saudi Aramco contracts manager. Delivered projects from Riyadh to the Maldives.",
        fullProfile: {
          summary:
            "A business development and project management executive with 30+ years of experience across construction, industrial automation, infrastructure, e-commerce, and operations & maintenance with local and international companies. Skilled in contracts, budgets, cost control, and leading multidisciplinary teams from origination to delivery.",
          education: [
            "Industrial Control & Automation Engineering — Germany",
            "AA, Computer Science & Business Administration — Los Angeles City College, USA",
            "Training: Project, Risk & Quality Management (WNG Associates) · Automation (FESTO)",
          ],
          languages: [
            "Arabic (native) · English (fluent) · Spanish (intermediate)",
          ],
          expertise: [
            "Business Development & E-Commerce",
            "Construction & Electromechanical (MEP)",
            "Infrastructure & Gas Networks",
            "Project Management",
            "Contracts, Budget & Cost Control",
            "Industrial Automation",
          ],
          experience: [
            {
              org: "Green Planet Holding",
              title: "Director, Special Projects",
              meta: "Riyadh | Current",
              bullets: [
                "Leads special projects from feasibility through international partnerships and delivery.",
                "Develops waste-to-value projects, including dry waste and wet waste plant licensing.",
                "Prepares market studies, commercial proposals, and joint venture structures.",
              ],
            },
            {
              org: "Designmark Group (Swiss)",
              title: "General Manager – UAE Branch | BD & Projects Manager",
              meta: "2017 – 2025",
              bullets: [
                "Managed the UAE branch as General Manager and led regional business development and client acquisition.",
                "Directed project delivery, contracts, budgets, cost control, and subcontractor scope compliance.",
              ],
            },
            {
              org: "SK Global (South Korea)",
              title: "Production & Automation Division Manager",
              meta: "1997 – 2006",
              bullets: [
                "Led the production and automation division and managed industrial automation sales projects as Regional Sales Manager.",
                "Handled manpower planning, staff evaluation, and technical project assignments.",
              ],
            },
          ],
          achievements: [
            "30+ years of business development, contracts, and project management experience",
            "Managed Saudi Aramco contracts at Arabian Precision Industrial",
            "Delivered a flagship resort infrastructure project in the Maldives",
            "Supplied and installed an LPG bypass system at Al Faisaliah Tower, Riyadh",
            "General Manager of Designmark Group's UAE branch (2017–2025)",
          ],
        },
      },
    ] as TeamMember[],
    expertiseSection: {
      eyebrow: "Capabilities Matrix",
      title: "Expertise at a Glance",
      items: [
        "Investment & Finance",
        "Engineering",
        "Project Management",
        "Government & Regulation",
        "Construction & MEP",
        "Industrial Automation",
        "Waste & Circular Economy",
        "Deal Structuring",
      ],
    },
  },
  partners: {
    eyebrow: "Technology Partners",
    title: "Global Partners, Regional Value",
    subtitle:
      "We connect proven international technology from the United States, China, and Singapore with Saudi and GCC opportunities.",
    networkHeading: "Our Technology Partners",
    networkSubtitle: "Proven international technologies and delivery capabilities",
    source: "Sources: company websites and announcements (CPG, Encina/BASF, BHS).",
    tableHeaders: {
      partner: "Partner",
      base: "Base",
      technology: "Technology",
      credentials: "Credentials",
    },
    list: [
      {
        id: "cucde",
        name: "CUCDE",
        country: "China",
        logo: null,
        focus: "BOT Waste-to-Energy & Remediation",
        capability: "Waste-to-Energy | landfills elimination",
        technology: "Large Waste-to-Energy (BOT finance), Landfill elimination and land remediation",
        credentials: "Engineering, Construction, Logistics and O&M",
      },
      {
        id: "cpg",
        name: "CPG",
        country: "Singapore",
        logo: "/images/partners/cpg.svg",
        focus: "Large-Scale Waste-to-Energy",
        capability: "Large-scale waste-to-energy",
        technology: "Engineering, design and delivery of large-scale waste-to-energy plants",
        credentials: "Formerly Singapore’s Public Works Department; 1,500+ staff across Asia-Pacific",
      },
      {
        id: "encina",
        name: "ENCINA",
        country: "USA",
        logo: "/images/partners/encina.svg",
        focus: "Polyolefin Recovery & Chemicals",
        capability: "Plastic waste to aromatic chemicals",
        technology: "Catalytic conversion of end-of-life plastics into ISCC+ certified circular chemicals",
        credentials: "Long-term circular benzene offtake agreement with BASF",
      },
      {
        id: "arti",
        name: "ARTI",
        country: "USA",
        logo: "/images/partners/arti.png",
        focus: "Fuels, SAF & Agro-Energy",
        capability: "Waste & sludge to fuels",
        technology:
          "Organic waste and sludge to aviation and other fuels; Waste tires to diesel and carbon black; agro-waste to fuels",
        credentials: "Technology developer and Modular Plants delivery",
      },
      {
        id: "bhs",
        name: "BHS",
        country: "USA",
        logo: "/images/partners/bhs.png",
        focus: "Material Recovery & Organics",
        capability: "Waste sorting & anaerobic digestion",
        technology:
          "Material recovery facilities with advanced robotized sorting. Anaerobic digestion of residual organics",
        credentials: "Founded 1976 in Eugene, Oregon; MRFs - Los Angeles, Monterey, Aberdeen and others",
      },
    ] as PartnerItem[],
    sectorsHeading: "7 Sectors We Serve",
    sectorsSubtitle:
      "Cross-sector fluency enabling bankable structures across private industry, institutional capital, and public infrastructure.",
    sectors: [
      {
        title: "Industrial",
        description: "Large-scale industrial plants, polyolefin & chemical facilities, and industrial automation.",
      },
      {
        title: "Real Estate",
        description: "Flagship commercial, residential, and mixed-use urban infrastructure developments.",
      },
      {
        title: "Infrastructure",
        description: "Municipal utilities, water and sewage networks, and build-operate-transfer public assets.",
      },
      {
        title: "Energy & Fuels",
        description: "Waste-to-energy plants, sustainable aviation fuel (SAF), diesel recovery, and district cooling.",
      },
      {
        title: "Environment",
        description: "Landfill elimination, land remediation, material recovery facilities, and circular economy programs.",
      },
      {
        title: "Banking & Investment",
        description: "Project finance, Islamic & asset-based structuring, institutional capital raising, and JVs.",
      },
      {
        title: "Government",
        description: "Performance-based contracting, regulatory policy, KPI frameworks, and PPP execution.",
      },
    ],
  },
  contact: {
    eyebrow: "Get in Touch",
    title: "Have a Project or an Investment in Mind? Let's Talk.",
    subtitle:
      "Whether you are an investor looking for opportunities in Saudi Arabia, or a project owner looking for capital and a delivery partner, our team is ready to help.",
    detailsHeading: "Headquarters & Direct Channels",
    labels: {
      location: "Headquarters",
      website: "Website",
      email: "Email",
    },
    form: {
      heading: "Start a Conversation",
      subheading: "Share an overview of your project, mandate, or investment criteria.",
      name: "Full Name",
      namePlaceholder: "e.g., Abdullah Al-Mansour",
      company: "Company / Institution (Optional)",
      companyPlaceholder: "e.g., Horizon Capital Partners",
      email: "Business Email",
      emailPlaceholder: "name@company.com",
      role: "I am an",
      roles: [
        { value: "Investor", label: "Investor" },
        { value: "Project Owner", label: "Project Owner" },
        { value: "Partner", label: "Technology / Strategic Partner" },
      ],
      message: "Project or Inquiry Details",
      messagePlaceholder: "Briefly describe your project scope, sector, capital requirements, or partnership inquiry...",
      submit: "Submit Inquiry",
      submitting: "Sending Inquiry...",
      errorGeneric: "Unable to send your message right now. Please try again later.",
      errorRateLimit: "Too many requests. Please wait a few minutes before trying again.",
      errors: {
        name: "Please enter your full name (2–100 characters).",
        company: "Company name must be 120 characters or fewer.",
        email: "Please enter a valid business email address.",
        message: "Please provide a brief description of your inquiry (10–3,000 characters).",
      },
      success: {
        title: "Inquiry Received",
        body: "Thank you for contacting Green Planet Holding & Oxara Planet Ltd. Our executive team in Riyadh will review your submission and respond promptly.",
        reset: "Send Another Inquiry",
      },
    },
  },
  footer: {
    tagline:
      "Green Planet Holding & Oxara Planet Ltd. — Advanced Waste Management Solutions — Saudi Arabia & GCC.",
    quickLinks: "Navigation",
    entities: "Our Group",
    contact: "Riyadh Office",
    rights: "All rights reserved.",
  },
};

export type Dictionary = typeof en;
