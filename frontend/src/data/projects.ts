export interface FeaturedProject {
  id: string;
  title: string;
  subtitle: string;
  problem: string;
  approach: string;
  outcome: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  accent: 'coral' | 'skyBlue' | 'lavender';
}

export const featuredProjects: FeaturedProject[] = [
  {
    id: 'vibemap',
    title: 'VibeMap',
    subtitle: 'AI Music Discovery Engine',
    problem:
      'Traditional music discovery relies on rigid genre tags or collaborative filtering that misses nuanced mood, texture, and lyrical atmosphere.',
    approach:
      'Built a semantic music discovery engine encoding track characteristics into 384-dimensional embeddings, indexed in Qdrant and orchestrated with FastAPI, LangChain, and the Spotify API.',
    outcome:
      'Delivers mood-based track recommendations with sub-2ms vector retrieval.',
    technologies: ['Python', 'FastAPI', 'Qdrant', 'Spotify API', 'LangChain'],
    githubUrl: 'https://github.com/niya-shroff',
    accent: 'coral'
  },
  {
    id: 'touchless-control',
    title: 'Touchless Control',
    subtitle: 'Real-Time Gesture-Based Input',
    problem:
      'Hands-free interaction often suffers from sluggish frame rates and jittery tracking that make cursor control unusable in real-time settings.',
    approach:
      'Engineered a computer vision pipeline using OpenCV and MediaPipe hand landmarks, streamed over WebRTC with a lightweight Streamlit interface.',
    outcome:
      'Achieves responsive, real-time gesture-based cursor control at 30 FPS and under 50ms latency.',
    technologies: ['Python', 'OpenCV', 'MediaPipe', 'Streamlit', 'WebRTC'],
    githubUrl: 'https://github.com/niya-shroff',
    accent: 'skyBlue'
  },
  {
    id: 'linkedin-scraper',
    title: 'LinkedIn Profile Extractor',
    subtitle: 'Full-Stack Profile Parsing Tool',
    problem:
      'Manually collecting structured public profile details for research and networking workflows is repetitive and error-prone.',
    approach:
      'Built a Python REST API backend paired with a React frontend to parse, structure, and inspect profile data cleanly.',
    outcome:
      'Streamlines structured profile extraction through an accessible web interface.',
    technologies: ['Python', 'React', 'REST API'],
    githubUrl: 'https://github.com/niya-shroff/LinkedinScraper',
    accent: 'lavender'
  }
];
