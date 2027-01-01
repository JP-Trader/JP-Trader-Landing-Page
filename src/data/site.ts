import type { IconName } from '../components/Icon';

export const company = {
  name: 'Porvaxen',
  website: 'https://porvaxen.com/',
  email: 'info@porvaxen.com',
  phone: '+91 99947 75475',
  phoneHref: 'tel:+919994775475',
  address: '26/C, Thangaraj Layout, East Shanmugapuram, Villupuram, Tamil Nadu, India 605602',
};

export const navLinks = [
  { label: 'Offers', href: '#offers' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Who You Work With', href: '#founder' },
  { label: 'Tech Stack', href: '#stack' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

export interface Card {
  title: string;
  description: string;
  icon: IconName;
  /** Short label for compact places such as the hero orbit. */
  short?: string;
}

/** Order matters: the first three (what we build) sit on the hero's inner ring, the rest on the outer ring. */
export const services: Card[] = [
  { title: 'Web Application Development', short: 'Web Apps', icon: 'web', description: 'Custom, scalable, secure web applications tailored to your business requirements.' },
  { title: 'iOS App Development', short: 'iOS Apps', icon: 'apple', description: 'Native or cross-platform mobile applications for Apple iPhone and iPad.' },
  { title: 'Android App Development', short: 'Android Apps', icon: 'android', description: 'Modern Android applications with intuitive interfaces and reliable performance.' },
  { title: 'QA & Testing Solutions', short: 'QA & Testing', icon: 'qa', description: 'Manual and automated testing: functional, regression, API, performance and security testing with test automation frameworks and clear reports.' },
  { title: 'DevOps Solutions', short: 'DevOps', icon: 'devops', description: 'CI/CD pipelines, infrastructure as code, containerization, cloud setup and monitoring so releases are fast, repeatable and reliable.' },
  { title: 'AI Agent Integration & Automation', short: 'AI Agents', icon: 'ai', description: 'AI agents and LLM-powered assistants built into your apps and workflows, automating repetitive processes with human-in-the-loop controls.' },
  { title: 'Application Security', short: 'AppSec', icon: 'shield', description: 'Security built in from day one: secure code review, SAST/DAST and dependency scanning, penetration testing, hardening and fixes, aligned with OWASP guidance.' },
  { title: 'Application Deployment', short: 'Deployment', icon: 'cloud', description: 'Build, configure, test and deploy to web servers, cloud infrastructure, the Apple App Store and Google Play Store.' },
  { title: 'Application Maintenance', short: 'Maintenance', icon: 'wrench', description: 'Bug fixes, security updates, performance optimization, version upgrades and ongoing technical support.' },
];

export interface StackGroup {
  title: string;
  icon: IconName;
  summary: string;
  tools: string[];
}

/** Tools we build with, grouped by layer. Edit freely; the section renders from this list. */
export const stack: StackGroup[] = [
  { title: 'Frontend', icon: 'web', summary: 'Fast, accessible interfaces.', tools: ['React', 'Next.js', 'TypeScript', 'Vite', 'Tailwind CSS'] },
  { title: 'Mobile', icon: 'apple', summary: 'Native and cross-platform apps.', tools: ['Swift', 'Kotlin', 'Flutter', 'React Native'] },
  { title: 'Backend & Data', icon: 'code', summary: 'APIs, services and storage.', tools: ['Node.js', 'Python', 'Spring Boot', 'PostgreSQL', 'MongoDB', 'Redis'] },
  { title: 'QA & Testing', icon: 'qa', summary: 'Automation at every level.', tools: ['Playwright', 'Selenium', 'Cypress', 'Appium', 'Postman', 'JMeter'] },
  { title: 'DevOps & Cloud', icon: 'devops', summary: 'Repeatable, observable delivery.', tools: ['Docker', 'Kubernetes', 'GitHub Actions', 'Jenkins', 'Terraform', 'AWS', 'Azure'] },
  { title: 'AI & Automation', icon: 'ai', summary: 'Agents that do the busywork.', tools: ['Claude API', 'OpenAI API', 'LangChain', 'MCP', 'n8n', 'Python'] },
  { title: 'Security', icon: 'shield', summary: 'Find and fix before attackers do.', tools: ['OWASP ZAP', 'Burp Suite', 'Semgrep', 'SonarQube', 'Trivy', 'Snyk'] },
];

export const processSteps = [
  { title: 'Requirements', description: 'We clarify goals, users, scope and constraints before any code is written.' },
  { title: 'UI/UX Design', description: 'Wireframes and interface designs that are clear, accessible and on-brand.' },
  { title: 'Development', description: 'Clean, modular, documented code built in reviewable increments.' },
  { title: 'Testing', description: 'Functional, regression, security and device testing, automated wherever it pays off.' },
  { title: 'Deployment', description: 'Server, cloud and store releases through automated pipelines, following Apple and Google submission requirements.' },
  { title: 'Ongoing Support', description: 'Maintenance, updates and technical help after launch.' },
];

export const reasons: Card[] = [
  { title: 'Customized Solutions', icon: 'puzzle', description: 'Built around your workflow, not a one-size-fits-all template.' },
  { title: 'Maintainable Code', icon: 'code', description: 'Structured, documented code your team can extend.' },
  { title: 'Scalability', icon: 'layers', description: 'Architecture that can grow with your users and data.' },
  { title: 'Security First', icon: 'shield', description: 'Application security is a focus, not an afterthought: secure coding, scanning and testing on every project.' },
  { title: 'Technical Support', icon: 'headset', description: 'Responsive help for fixes, upgrades and questions.' },
];

export interface Offer {
  id: string;
  title: string;
  icon: IconName;
  pitch: string;
  forWho: string;
  includes: string[];
  youGet: string[];
  /** Inquiry topic preselected when the visitor clicks this offer's button. */
  topic: string;
}

/** Fixed-scope lead offers. Shown above the full service list. No prices: a fixed quote follows a free call. */
export const offers: Offer[] = [
  {
    id: 'aws-check',
    title: 'AWS Cost & Security Health Check',
    icon: 'chart',
    pitch: 'Find out where your AWS bill is leaking money and where your account is exposed, then get a clear plan to fix both.',
    forWho: 'Startups and SMBs running production on AWS who feel the bill is too high or have never had a security review.',
    includes: [
      'Read-only review using an IAM role you control and can revoke at any time',
      'Cost: idle and oversized resources, Savings Plans / Reserved Instance coverage, storage, snapshots and data-transfer waste',
      'Security: CIS AWS Foundations checks, public S3 buckets and open security groups, IAM and access-key hygiene, logging and threat-detection coverage',
    ],
    youGet: [
      'A prioritised report with estimated monthly savings and step-by-step fixes',
      'A walkthrough call with your team',
      'Optional: we implement the fixes for you',
    ],
    topic: 'AWS Cost & Security Health Check',
  },
  {
    id: 'devsecops',
    title: 'DevOps + Security Pipeline Setup',
    icon: 'devops',
    pitch: 'Ship faster without shipping vulnerabilities: an automated build, test and deploy pipeline with security checks built in.',
    forWho: 'Product teams still deploying by hand, or with a pipeline that has no security scanning.',
    includes: [
      'CI/CD on GitHub Actions, GitLab CI or Jenkins, with Docker builds and deployment to AWS or Kubernetes',
      'Security gates: SAST (Semgrep), dependency and container scanning (Trivy / Snyk), secrets detection',
      'Infrastructure as code with Terraform, plus monitoring with Prometheus and Grafana',
    ],
    youGet: [
      'A working pipeline in your own repository and cloud account',
      'Documentation and a handover session for your team',
      'Optional: ongoing support and maintenance',
    ],
    topic: 'DevOps + Security Pipeline Setup',
  },
];

/** Founder profile, deliberately without a personal name or employer/client names. */
export const founder = {
  heading: 'Led by a hands-on DevOps & security engineer',
  intro:
    'Porvaxen is led by an engineer with 2+ years of hands-on work running production cloud systems for enterprise clients. You work directly with the person doing the work: no account managers, no hand-offs.',
  skills: [
    'AWS and Azure: production infrastructure, IAM, networking and cost control',
    'Kubernetes (EKS) and Helm deployments',
    'CI/CD with GitHub Actions, GitLab CI and Jenkins; Terraform',
    'Monitoring and logging with Prometheus, Grafana and Loki',
    'Cloud security posture reviews, SIEM and endpoint security tooling',
    'AI agents and automation built on the Claude API and MCP',
  ],
};

export const inquiryTopics = [
  'AWS Cost & Security Health Check',
  'DevOps + Security Pipeline Setup',
  'Web Application',
  'iOS App',
  'Android App',
  'Deployment',
  'Maintenance & Support',
  'QA & Testing',
  'DevOps',
  'AI Agents & Automation',
  'Application Security',
  'Other',
];
