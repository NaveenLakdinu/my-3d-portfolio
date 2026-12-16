// All facts come from the CV (Page 1-2). Edit here only.
export const profile = {
  name: 'Naveen Lakdinu Rathnayaka', title: 'Full-Stack & Systems Engineer', location: 'Maharagama, Sri Lanka',
  email: 'naveengeethlakdinu@gmail.com', phone: '+94 70 338 5349',
  github: 'https://github.com/NaveenLakdinu', linkedin: 'https://linkedin.com/in/r-m-n-g-lakdinu-639143340',
};
export const skills = [
  ['Languages', ['Go', 'Java', 'Python', 'TypeScript', 'JavaScript', 'SQL', 'C/C++']],
  ['Web & Backend', ['Spring Boot', 'Next.js', 'Node.js', 'Express', 'FastAPI', 'Jakarta EE / Servlets', 'RESTful APIs']],
  ['Databases & Storage', ['PostgreSQL', 'MySQL', 'SQLite', 'Supabase', 'Redis']],
  ['Tools & DevOps', ['Git', 'GitHub Actions (CI/CD)', 'Docker', 'Selenium WebDriver', 'Postman', 'Linux / Bash']],
  ['Core Competencies', ['Distributed Consensus (Raft)', 'Microservices Architecture', 'Database Concurrency', 'File Systems (MBR/GPT)']],
];
export const projects = [
  { id: 'raft', title: 'Distributed Raft Key-Value Cluster', kind: 'Distributed systems', role: 'Lead Developer', type: 'Personal project',
    tech: ['Go', 'WebSockets', 'Docker', 'HTML5', 'JavaScript'],
    overview: 'A 3-node distributed key-value store in Go implementing Raft consensus: leader election, log replication and heartbeats.',
    points: ['Handled network partitions, split-vote recovery and state persistence under simulated node failure.', 'Achieved sub-50ms log replication latency.', 'Built a real-time WebSocket dashboard to observe the cluster.'] },
  { id: 'incident', title: 'Incident Runbook & Triage Platform', kind: 'Cloud platform', role: 'Full-Stack Developer', type: 'Full-stack project',
    tech: ['Next.js', 'Supabase', 'Tailwind CSS', 'PostgreSQL', 'LLM API'],
    overview: 'A cloud incident collaboration engine with real-time alerting, lifecycle tracking and AI-assisted runbook triage workflows.',
    points: ['Configured PostgreSQL with Row-Level Security (RLS) policies.', 'Automated schema migrations.', 'Secure multi-tenant access control.'] },
  { id: 'qa', title: 'Automated QA & File System Analysis Suite', kind: 'Testing & systems', role: 'Developer', type: 'Systems & testing project',
    tech: ['Java', 'Selenium WebDriver', 'Python', 'Binary Hex Analysis'],
    overview: 'An automated UI testing suite plus low-level disk analysis tooling.',
    points: ['50+ assertions across dynamic web flows, form validations and pagination.', 'Analyzed MBR, GPT and VBR partition layouts and filesystem structures.', 'Parsed raw binary disk sectors with custom extraction scripts.'] },
];
// The CV only gives the profile links, not per-project repository URLs. Add real repo URLs here when ready.
export const repoUrls = { raft: null, incident: null, qa: null };
