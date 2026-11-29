/*
  The architecture diagram in the Engineering section.
  Node x/y are percentages of a square canvas.
*/
export const nodes = [
  { id: 'user', label: 'User', sub: 'Browser · mobile', x: 28, y: 9, role: 'Where every request starts. Everything below exists to make this moment fast and obvious.' },
  { id: 'client', label: 'React / Flutter', sub: 'Interface', x: 28, y: 36, role: 'Responsive interfaces, state management, and clean loading, empty, and error states.' },
  { id: 'api', label: 'Spring Boot / Node', sub: 'REST & Microservices', x: 28, y: 63, role: 'JWT/OAuth2 security, validation, rate limiting, and business rules.' },
  { id: 'db', label: 'MySQL / PostgreSQL', sub: 'JPA & Relational', x: 28, y: 90, role: 'Indexed relational schemas and transactional integrity.' },
  { id: 'ai', label: 'Python / PyTorch', sub: 'AI & Gemini API', x: 78, y: 40, kind: 'service', role: 'Semantic embeddings, ML inference endpoints, and Generative AI workflows.' },
  { id: 'servicenow', label: 'ServiceNow', sub: 'CAD & CSA Workflows', x: 78, y: 63, kind: 'service', role: 'Scoped apps, Flow Designer automation, and IntegrationHub REST spokes.' },
  { id: 'deploy', label: 'Docker & Cloud', sub: 'CI/CD · Render · Vercel', x: 78, y: 86, kind: 'service', role: 'Containerized services and automated builds so shipping is repeatable.' },
]

export const links = [
  { from: 'user', to: 'client', d: 'M28 9 V36' },
  { from: 'client', to: 'api', d: 'M28 36 V63' },
  { from: 'api', to: 'db', d: 'M28 63 V90' },
  { from: 'api', to: 'ai', d: 'M28 63 H53 V40 H78' },
  { from: 'api', to: 'servicenow', d: 'M28 63 H78' },
  { from: 'api', to: 'deploy', d: 'M28 63 H53 V86 H78' },
]

export const technologies = [
  {
    id: 'java', name: 'Java & Spring Boot', group: 'Backend', path: ['client', 'api', 'db'],
    role: 'High-concurrency REST microservices with Spring Security, JWT, and Hibernate ORM.',
    snippet: "@RestController\n@RequestMapping(\"/api/v1/matches\")\npublic ResponseEntity<MatchScore> evaluate(@Valid @RequestBody ResumeDTO dto)",
  },
  {
    id: 'react', name: 'React & TypeScript', group: 'Frontend', path: ['user', 'client'],
    role: 'Fast, typed single-page applications with clean component architecture.',
    snippet: "const { data, status } = useAnalysis({ resumeId })\nif (status === 'error') return <Retry />",
  },
  {
    id: 'python', name: 'Python & PyTorch', group: 'AI / ML', path: ['api', 'ai'],
    role: 'Deep learning, semantic embeddings, and Generative AI integrations.',
    snippet: "embeddings = model.encode(resume_tokens, normalize_embeddings=True)\nscore = cosine_similarity(embeddings, jd_vector)",
  },
  {
    id: 'servicenow', name: 'ServiceNow (CAD & CSA)', group: 'Enterprise', path: ['api', 'servicenow'],
    role: 'Scoped applications, App Engine Studio, Flow Designer, and Service Portal widgets.',
    snippet: "var gr = new GlideRecord('incident');\ngr.addActiveQuery();\ngr.query();",
  },
  {
    id: 'blockchain', name: 'Ethereum & Solidity', group: 'Web3', path: ['api', 'db'],
    role: 'Tamper-proof certificate issuance with SHA-256 hashing and Bloom Filter lookup.',
    snippet: "function verifyCertificate(bytes32 certHash) public view returns (bool) {\n  return certificates[certHash].isValid;\n}",
  },
  {
    id: 'databases', name: 'MySQL & PostgreSQL', group: 'Data', path: ['db'],
    role: 'Normalized relational schemas, JPA indexing, and Redis caching.',
    snippet: "CREATE INDEX idx_cert_sha256 ON certificates (sha256_hash);",
  },
  {
    id: 'devops', name: 'Docker & GitHub Actions', group: 'DevOps', path: ['client', 'api', 'db', 'deploy'],
    role: 'Multi-stage Docker containers and automated CI/CD pipelines.',
    snippet: "docker build -t venkatesh/resume-engine:latest .",
  },
]
