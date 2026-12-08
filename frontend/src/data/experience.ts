export interface ExperienceItem {
  title: string;
  company: string;
  location: string;
  period: string;
  type: 'Full-time' | 'Internship' | 'Research' | 'Nonprofit';
  description: string;
  achievements: string[];
  technologies: string[];
  links?: { title: string; url: string }[];
}

export const experiences: ExperienceItem[] = [
  {
    title: 'AI Product Manager (Associate), CIB Global Payments',
    company: 'JPMorganChase',
    location: 'New York, NY',
    period: 'September 2026 – Present',
    type: 'Full-time',
    description:
      'Associate-level AI Product Manager within Corporate & Investment Bank Global Payments, building agentic AI capabilities inside JPMorgan Access (JPMorganChase\'s corporate banking platform) by translating complex AI systems into reliable, permission-aware client experiences.',
    achievements: [
      'Defining product strategy and multi-agent experiences for corporate banking clients across payment search, payment status, account balances, reporting, and entitlements.',
      'Architecting agent orchestration, planning and execution patterns, tool integrations, and permission-aware workflows.',
      'Establishing agent evaluation frameworks covering task completion, accuracy, retrieval quality, and execution reliability.',
      'Defining retrieval strategies across MongoDB and Snowflake, balancing data freshness, latency, context limits, and scalability.'
    ],
    technologies: [
      'AI Product Strategy',
      'Multi-Agent Systems',
      'Agent Orchestration',
      'LLM Evaluation',
      'RAG',
      'Context Engineering',
      'MongoDB',
      'Snowflake'
    ]
  },
  {
    title: 'Software Engineer, AWM Private Bank',
    company: 'JPMorganChase',
    location: 'New York, NY',
    period: 'August 2025 – September 2026',
    type: 'Full-time',
    description:
      'Full-stack and AI engineer within Asset & Wealth Management Private Bank, designing and shipping production intelligence platforms, LangGraph agent workflows, and high-leverage data automation.',
    achievements: [
      'Led rollout of a React and FastAPI business intelligence platform consolidating 10+ dashboards and surfacing 1,000+ automated insights for leadership.',
      'Built LangGraph and FastAPI agents into CRM workflows to retrieve prospect and client intelligence, reducing research from days to seconds.',
      'Improved advisor feedback cycles from biweekly to weekly through streamlined product and engineering iteration.',
      'Automated Morningstar ETF rating publications, reducing turnaround from days to minutes.',
      'Automated SPAC Beneficial Ownership reporting (100+ hours to approximately 2 minutes) and improved Elasticsearch query performance by 50%.',
      'Presented an agentic AWS infrastructure-as-code solution at Innovation Week.'
    ],
    technologies: ['LangGraph', 'FastAPI', 'React', 'Python', 'AWS', 'Elasticsearch', 'Terraform']
  },
  {
    title: 'Software Engineering Intern',
    company: 'J.P. Morgan Asset Management',
    location: 'New York, NY',
    period: 'June 2024 – August 2024',
    type: 'Internship',
    description:
      'Engineered backend microservices and frontend interfaces supporting Highbridge hedge fund beneficial ownership data within Asset & Wealth Management.',
    achievements: [
      'Developed Java backend microservices and React interfaces supporting Highbridge hedge fund beneficial ownership data.',
      'Improved codebase scalability across the line of business through reusable abstractions.'
    ],
    technologies: ['Java', 'Spring Boot', 'React', 'Microservices']
  },
  {
    title: 'Undergraduate Researcher',
    company: 'Human Computer Interaction & Visualization Lab, UMass Amherst',
    location: 'Amherst, MA',
    period: 'February 2023 – January 2024',
    type: 'Research',
    description:
      'Conducted research in data visualization and network analysis, collaborating with post-doctoral researchers and faculty on interactive graph modeling.',
    achievements: [
      'Built graph-based visualizations in Python using Pandas, NetworkX, and Gephi.',
      'Modeled hidden academic supervisor-supervisee network relationships using D3.js, React, Express, and Sigma.js.'
    ],
    technologies: ['Python', 'Pandas', 'NetworkX', 'Gephi', 'D3.js', 'React', 'Sigma.js'],
    links: [
      { title: 'Lab Website', url: 'https://groups.cs.umass.edu/hci-vis/' },
      { title: 'Research Presentation', url: 'https://tinyurl.com/hci-vis-presentation' }
    ]
  },
  {
    title: 'Software Engineering Intern, Legal Tech',
    company: 'JPMorganChase',
    location: 'Jersey City, NJ',
    period: 'June 2023 – August 2023',
    type: 'Internship',
    description:
      'Co-developed full-stack data extraction and analytics tooling within Corporate Technology and Legal Tech.',
    achievements: [
      'Co-developed a React and Python data extraction application for Adobe Analytics.',
      'Collaborated across engineering teams using Agile workflows and Jira.'
    ],
    technologies: ['React', 'Python', 'Flask', 'Adobe Analytics', 'AWS', 'Jira', 'Agile']
  }
];
