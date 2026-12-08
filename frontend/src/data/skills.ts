export interface SkillGroup {
  id: string;
  title: string;
  summary: string;
  items: string[];
  accent: 'coral' | 'lavender' | 'skyBlue' | 'mint';
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'ai-agentic',
    title: 'AI & Agentic Systems',
    summary: 'Designing multi-agent workflows, context pipelines, and reliable evaluation loops.',
    items: [
      'LangChain',
      'LangGraph',
      'MCP',
      'Multi-Agent Systems',
      'RAG',
      'Tool Calling',
      'Agent Evaluation',
      'Context Engineering',
      'Agent Harnesses'
    ],
    accent: 'coral'
  },
  {
    id: 'product',
    title: 'Product',
    summary: 'Translating ambiguous technical capabilities into clear client outcomes.',
    items: [
      'Product Strategy',
      'Roadmapping',
      'Technical Requirements',
      'Product Discovery',
      'Agile Delivery',
      'System Architecture'
    ],
    accent: 'lavender'
  },
  {
    id: 'languages-frameworks',
    title: 'Languages & Frameworks',
    summary: 'Shipping production APIs, full-stack web applications, and data services.',
    items: [
      'Python',
      'Java',
      'JavaScript / TypeScript',
      'SQL',
      'FastAPI',
      'React',
      'Node.js',
      'Spring Boot'
    ],
    accent: 'skyBlue'
  },
  {
    id: 'data-infra',
    title: 'Data & Infrastructure',
    summary: 'Balancing freshness, latency, retrieval quality, and deployment reliability.',
    items: [
      'MongoDB',
      'Snowflake',
      'Qdrant',
      'AWS',
      'Docker',
      'Terraform',
      'Harness'
    ],
    accent: 'mint'
  }
];
