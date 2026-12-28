export type CourseCategory = 'All Programs' | 'AI & Security' | 'Core Languages' | 'Data & Systems';

export type CourseLevel = 'Beginner' | 'Intermediate' | 'All Levels';

export interface CourseModule {
  weekRange: string;
  title: string;
  summary: string;
  topics: string[];
}

export interface CourseInstructor {
  name: string;
  role: string;
  background: string;
}

export interface Course {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  category: Exclude<CourseCategory, 'All Programs'>;
  level: CourseLevel;
  durationWeeks: number;
  hoursPerWeek: number;
  format: string;
  nextCohort: string;
  imageUrl: string;
  imageAlt: string;
  summary: string;
  overview: string;
  tools: string[];
  capstones: string[];
  outcomes: string[];
  instructor: CourseInstructor;
  modules: CourseModule[];
}

export interface MethodologyStage {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  weeklyRhythm: string;
  deliverable: string;
  sampleLabel: string;
  sampleCode: string;
  linkedCourseId: string;
}

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  program: string;
  before: string;
  outcome: string;
  metric: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const COURSES: Course[] = [
  {
    id: 'generative-ai',
    code: 'SN-101',
    title: 'Generative AI',
    shortTitle: 'Generative AI',
    category: 'AI & Security',
    level: 'Intermediate',
    durationWeeks: 14,
    hoursPerWeek: 10,
    format: '100% Online',
    nextCohort: 'Feb 17, 2027',
    imageUrl: '/src/assets/images/course_generative_ai_1798384913287.jpg',
    imageAlt: 'AI researcher analyzing neural network visualizations on dual monitors in a midnight-blue studio',
    summary:
      'Design, fine-tune, evaluate, and ship production LLM pipelines, multimodal systems, and retrieval-augmented applications.',
    overview:
      'Move past surface-level prompt demos to engineer dependable generative systems. You will implement vector retrieval, structured tool calling, systematic evaluation harnesses, and cost-aware inference services ready for real users.',
    tools: ['Python', 'PyTorch', 'Transformers', 'Vector Databases', 'FastAPI', 'Evaluation Harnesses'],
    capstones: [
      'Domain-grounded RAG research assistant with citation verification and latency budgets',
      'Multi-step workflow agent with deterministic tool schemas and human-in-the-loop review',
      'Automated regression benchmark comparing prompt, context, and model variants'
    ],
    outcomes: [
      'Architect hybrid search and chunking pipelines with measurable retrieval recall',
      'Run structured evals to diagnose hallucinations, drift, and schema violations',
      'Deploy streaming multimodal APIs with token metering and guardrails'
    ],
    instructor: {
      name: 'Dr. Kavya Nair',
      role: 'Principal Applied AI Engineer',
      background: 'Former ML Systems Lead across enterprise search and multimodal synthesis teams.'
    },
    modules: [
      {
        weekRange: 'Weeks 1–3',
        title: 'Foundations of Modern Language & Multimodal Models',
        summary: 'Tokenization, attention mechanics, embeddings, and disciplined prompt engineering.',
        topics: ['Transformer architecture intuition', 'Structured JSON outputs', 'Temperature & sampling control']
      },
      {
        weekRange: 'Weeks 4–7',
        title: 'Retrieval-Augmented Generation & Memory',
        summary: 'Build accurate, verifiable knowledge systems over messy enterprise documents.',
        topics: ['Semantic & hybrid BM25 indexing', 'Reranking pipelines', 'Document parsing & citation grounding']
      },
      {
        weekRange: 'Weeks 8–10',
        title: 'Tool Calling, Agents & Fine-Tuning',
        summary: 'Orchestrate multi-step reasoning workflows and adapt open-weights models.',
        topics: ['Function-calling contracts', 'LoRA & QLoRA fine-tuning workflows', 'State machines & retry safety']
      },
      {
        weekRange: 'Weeks 11–14',
        title: 'Evaluation, Safety & Production Deployment',
        summary: 'Ship reliable AI products with measurable quality, latency, and cost ceilings.',
        topics: ['Offline & online evaluation sets', 'Prompt-injection mitigation', 'Observability & capstone defense']
      }
    ]
  },
  {
    id: 'c-cpp-programming',
    code: 'SN-102',
    title: 'C & C++ Programming',
    shortTitle: 'C & C++',
    category: 'Core Languages',
    level: 'All Levels',
    durationWeeks: 14,
    hoursPerWeek: 9,
    format: '100% Online',
    nextCohort: 'Feb 24, 2027',
    imageUrl: '/src/assets/images/course_cpp_programming_1798384913586.jpg',
    imageAlt: 'Systems developer workstation with low-level C++ memory code, mechanical keyboard, and microcontroller board',
    summary:
      'Build rock-solid mastery over memory management, pointers, modern C++20, data structures, and performance-critical systems code.',
    overview:
      'Understand how software truly executes on hardware. Starting from clean procedural C and advancing through modern C++20 abstractions, you will write leak-free, cache-friendly, concurrent software with profiling tools used in systems engineering.',
    tools: ['C17', 'C++20', 'GCC / Clang', 'CMake', 'GDB & Valgrind', 'Sanitizers'],
    capstones: [
      'Custom memory-pooled HTTP static file server with zero external dependencies',
      'Embedded-style sensor telemetry ring buffer and binary protocol parser',
      'Benchmarking suite analyzing cache locality across custom hash table designs'
    ],
    outcomes: [
      'Reason accurately about stack, heap, ownership, move semantics, and RAII',
      'Debug segfaults, race conditions, and memory leaks with GDB and AddressSanitizer',
      'Implement core data structures and graph algorithms from scratch'
    ],
    instructor: {
      name: 'Rohan Deshmukh',
      role: 'Staff Systems Software Engineer',
      background: 'Twelve years building low-latency networking stacks and embedded firmware.'
    },
    modules: [
      {
        weekRange: 'Weeks 1–3',
        title: 'C Foundations & Memory Mechanics',
        summary: 'Control flow, pointer arithmetic, arrays, structs, and manual heap discipline.',
        topics: ['Stack frames & pointers', 'Dynamic allocation safely', 'File I/O & compilation pipeline']
      },
      {
        weekRange: 'Weeks 4–7',
        title: 'Modern C++20 & Object Design',
        summary: 'Move seamlessly from C into expressive, zero-overhead abstractions.',
        topics: ['RAII & smart pointers', 'Move semantics & templates', 'STL containers & ranges']
      },
      {
        weekRange: 'Weeks 8–10',
        title: 'Data Structures, Algorithms & Complexity',
        summary: 'Implement and benchmark classic structures with hardware awareness.',
        topics: ['Trees, heaps & hash maps', 'Graph traversal & shortest path', 'Profiling & cache optimization']
      },
      {
        weekRange: 'Weeks 11–14',
        title: 'Concurrency, Sockets & Systems Capstone',
        summary: 'Ship multithreaded networked programs with sanitizer verification.',
        topics: ['Threads, mutexes & atomics', 'POSIX TCP sockets', 'CMake packaging & capstone review']
      }
    ]
  },
  {
    id: 'java-programming',
    code: 'SN-103',
    title: 'Java Programming',
    shortTitle: 'Java',
    category: 'Core Languages',
    level: 'Beginner',
    durationWeeks: 12,
    hoursPerWeek: 9,
    format: '100% Online',
    nextCohort: 'Mar 3, 2027',
    imageUrl: '/src/assets/images/course_java_programming_1798384918080.jpg',
    imageAlt: 'Software architect building enterprise Java microservices in a glass-walled studio overlooking a city skyline',
    summary:
      'Master object-oriented architecture, Java 21 concurrency, Spring Boot microservices, testing, and enterprise backend delivery.',
    overview:
      'Designed for aspiring backend engineers and computer science graduates preparing for production engineering roles. You will transition from clean Java fundamentals to designing resilient REST APIs, database-backed services, and automated test suites.',
    tools: ['Java 21', 'Spring Boot 3', 'Maven', 'JUnit 5', 'PostgreSQL', 'Docker'],
    capstones: [
      'Multi-role order and inventory microservice with transactional consistency',
      'JWT-secured student portal REST API with full integration test coverage',
      'Containerized Spring Boot service deployed with health checks and structured logs'
    ],
    outcomes: [
      'Model maintainable business domains using clean OOP and SOLID principles',
      'Build RESTful backend services using Spring Boot, Spring Data JPA, and DTO contracts',
      'Write reliable unit and integration tests using JUnit 5 and Mockito'
    ],
    instructor: {
      name: 'Meera Kulkarni',
      role: 'Senior Backend Architect',
      background: 'Led distributed payments and platform engineering initiatives across fintech systems.'
    },
    modules: [
      {
        weekRange: 'Weeks 1–3',
        title: 'Core Java & Object-Oriented Thinking',
        summary: 'Build fluency with strongly typed design, classes, interfaces, and collections.',
        topics: ['Encapsulation, inheritance & records', 'Collections framework & generics', 'Exception design & streams']
      },
      {
        weekRange: 'Weeks 4–6',
        title: 'JVM Internals, Concurrency & Testing',
        summary: 'Write thread-safe, testable applications ready for team codebases.',
        topics: ['Virtual threads & executors', 'Memory & garbage collection basics', 'JUnit 5 & Mockito test suites']
      },
      {
        weekRange: 'Weeks 7–9',
        title: 'Spring Boot & RESTful Service Engineering',
        summary: 'Construct clean APIs with validation, persistence, and layered architecture.',
        topics: ['Dependency injection & controllers', 'Spring Data JPA & migrations', 'Authentication & error contracts']
      },
      {
        weekRange: 'Weeks 10–12',
        title: 'Dockerization, Observability & Capstone',
        summary: 'Package, document, and ship an end-to-end backend system.',
        topics: ['OpenAPI documentation', 'Docker multi-stage builds', 'Logging, metrics & final defense']
      }
    ]
  },
  {
    id: 'python-programming',
    code: 'SN-104',
    title: 'Python Programming',
    shortTitle: 'Python',
    category: 'Core Languages',
    level: 'Beginner',
    durationWeeks: 12,
    hoursPerWeek: 8,
    format: '100% Online',
    nextCohort: 'Feb 17, 2027',
    imageUrl: '/src/assets/images/course_python_programming_1798384918246.jpg',
    imageAlt: 'Data scientist reviewing teal statistical plots and Python notebooks on a dark slate desk',
    summary:
      'Go from clean scripting fundamentals to data analysis, automation pipelines, typed web APIs, and introductory machine learning.',
    overview:
      'Python powers automation, analytics, backend development, and AI engineering. This cohort emphasizes idiomatic code quality, virtual environments, testing, exploratory data analysis, and practical FastAPI services rather than isolated syntax exercises.',
    tools: ['Python 3.12', 'NumPy', 'pandas', 'Matplotlib', 'FastAPI', 'pytest'],
    capstones: [
      'Automated ETL cleaning and reporting pipeline transforming raw CSV/JSON feeds',
      'Interactive analytics notebook uncovering churn and cohort retention drivers',
      'Typed FastAPI backend service backed by automated pytest fixtures'
    ],
    outcomes: [
      'Write clean, typed, well-tested Python modules following PEP 8 conventions',
      'Clean, join, aggregate, and visualize real-world tabular datasets with pandas',
      'Automate recurring engineering tasks and expose scripts as reliable web APIs'
    ],
    instructor: {
      name: 'Siddharth Rao',
      role: 'Lead Python & Data Engineer',
      background: 'Builds analytics platforms and developer tooling for high-growth SaaS teams.'
    },
    modules: [
      {
        weekRange: 'Weeks 1–3',
        title: 'Pythonic Foundations & Clean Structure',
        summary: 'Develop confident fluency with core data structures, functions, and tooling.',
        topics: ['Lists, dicts, sets & comprehensions', 'Modules, venv & type hints', 'File handling & CLI scripting']
      },
      {
        weekRange: 'Weeks 4–6',
        title: 'OOP, Testing & Error Resilience',
        summary: 'Turn quick scripts into maintainable software packages.',
        topics: ['Dataclasses & iterators', 'Structured logging & retries', 'pytest unit & fixture patterns']
      },
      {
        weekRange: 'Weeks 7–9',
        title: 'Data Analysis & Visualization',
        summary: 'Extract reliable decisions from messy operational datasets.',
        topics: ['NumPy vectorized operations', 'pandas merges & time series', 'Clear statistical charting']
      },
      {
        weekRange: 'Weeks 10–12',
        title: 'Web APIs, Automation & Capstone',
        summary: 'Connect your Python pipelines to the web and ship a portfolio project.',
        topics: ['Consuming REST APIs with httpx', 'Building APIs with FastAPI', 'Deployment & code review defense']
      }
    ]
  },
  {
    id: 'sql-database-management',
    code: 'SN-105',
    title: 'SQL & Database Management',
    shortTitle: 'SQL & Databases',
    category: 'Data & Systems',
    level: 'All Levels',
    durationWeeks: 10,
    hoursPerWeek: 8,
    format: '100% Online',
    nextCohort: 'Mar 10, 2027',
    imageUrl: '/src/assets/images/course_sql_database_1798384918355.jpg',
    imageAlt: 'Database engineer inspecting relational schema diagrams in front of a cool cyan-lit enterprise server corridor',
    summary:
      'Design normalized relational schemas, write analytical window queries, tune execution plans, and manage reliable production databases.',
    overview:
      'Every scalable product rests on trustworthy data storage. Through real PostgreSQL datasets, you will master schema normalization, complex joins, indexing strategies, transaction isolation, backups, and practical performance troubleshooting.',
    tools: ['PostgreSQL', 'SQL', 'EXPLAIN ANALYZE', 'Schema Migrations', 'pgAdmin', 'Redis Basics'],
    capstones: [
      'Normalized multi-tenant SaaS database schema with constraints and migration scripts',
      'Executive revenue and cohort retention query library powered by CTEs and window functions',
      'Query-tuning case study reducing slow report latency by more than 80%'
    ],
    outcomes: [
      'Model third-normal-form schemas with appropriate keys, checks, and foreign constraints',
      'Author readable CTEs, aggregations, and rolling window queries for business analytics',
      'Diagnose sequential scans and lock contention using query execution plans'
    ],
    instructor: {
      name: 'Ananya Chatterjee',
      role: 'Principal Database Reliability Engineer',
      background: 'Operated multi-terabyte PostgreSQL fleets for analytics and logistics platforms.'
    },
    modules: [
      {
        weekRange: 'Weeks 1–2',
        title: 'Relational Theory & Schema Design',
        summary: 'Translate real product rules into clean, anomaly-free tables.',
        topics: ['Entity-relationship modeling', 'Normalization (1NF–3NF)', 'Primary, foreign & unique constraints']
      },
      {
        weekRange: 'Weeks 3–5',
        title: 'Analytical SQL & Query Fluency',
        summary: 'Answer complex operational and product questions with clear SQL.',
        topics: ['Multi-table joins & subqueries', 'CTEs & recursive queries', 'Window functions & partitioning']
      },
      {
        weekRange: 'Weeks 6–8',
        title: 'Indexing, Query Plans & Performance',
        summary: 'Understand how PostgreSQL executes your queries under scale.',
        topics: ['B-Tree, GIN & partial indexes', 'Reading EXPLAIN ANALYZE', 'Table partitioning strategies']
      },
      {
        weekRange: 'Weeks 9–10',
        title: 'Transactions, Security & Reliability',
        summary: 'Keep critical production data consistent, backed up, and protected.',
        topics: ['ACID & isolation levels', 'Role-based access & migrations', 'Backups, PITR & capstone audit']
      }
    ]
  },
  {
    id: 'cybersecurity-using-ai',
    code: 'SN-106',
    title: 'Cybersecurity Using AI',
    shortTitle: 'Cybersecurity + AI',
    category: 'AI & Security',
    level: 'Intermediate',
    durationWeeks: 14,
    hoursPerWeek: 10,
    format: '100% Online',
    nextCohort: 'Mar 17, 2027',
    imageUrl: '/src/assets/images/course_cybersecurity_ai_1798384920007.jpg',
    imageAlt: 'Cybersecurity analyst studying encrypted network topology maps across dark monitors illuminated in cool cyan',
    summary:
      'Apply machine learning and defensive AI workflows to threat detection, log triage, anomaly hunting, and securing LLM-powered systems.',
    overview:
      'Modern security teams fight automated threats with intelligent defense. Combine core network and application security fundamentals with hands-on AI workflows for phishing triage, SIEM anomaly clustering, and adversarial testing of generative apps.',
    tools: ['Python', 'Wireshark', 'SIEM & Log Analysis', 'Scikit-learn', 'OWASP LLM Top 10', 'Linux'],
    capstones: [
      'AI-assisted SOC log triage pipeline summarizing high-severity alerts with evidence links',
      'Network anomaly detector trained on synthetic flow telemetry with false-positive tuning',
      'Security audit report testing an LLM web application against OWASP prompt and data risks'
    ],
    outcomes: [
      'Map real attack paths across networks, authentication flows, and cloud APIs',
      'Build automated triage scripts that reduce alert fatigue without hiding true positives',
      'Audit generative AI applications for prompt injection, data leakage, and unsafe tool use'
    ],
    instructor: {
      name: 'Vikramaditya Menon',
      role: 'Director of Security Engineering',
      background: 'Advised enterprise SOC teams on threat hunting, incident response, and AI red teaming.'
    },
    modules: [
      {
        weekRange: 'Weeks 1–3',
        title: 'Security Fundamentals & Threat Modeling',
        summary: 'Establish firm grounding in Linux, networking, IAM, and attacker methodology.',
        topics: ['TCP/IP, TLS & packet inspection', 'OWASP Top 10 web risks', 'STRIDE threat modeling']
      },
      {
        weekRange: 'Weeks 4–7',
        title: 'Anomaly Detection & ML for Defense',
        summary: 'Train practical classifiers and clustering pipelines on security telemetry.',
        topics: ['Log parsing & feature extraction', 'Unsupervised anomaly detection', 'Precision/recall trade-offs in SOCs']
      },
      {
        weekRange: 'Weeks 8–10',
        title: 'AI-Assisted Incident Triage & Automation',
        summary: 'Accelerate phishing analysis, alert enrichment, and containment playbooks.',
        topics: ['Automated IOC extraction', 'LLM-assisted incident summaries', 'Safe human approval workflows']
      },
      {
        weekRange: 'Weeks 11–14',
        title: 'Securing AI Systems & Capstone Defense',
        summary: 'Defend generative applications against adversarial misuse and leakage.',
        topics: ['Prompt injection & jailbreak defense', 'RAG access-control isolation', 'Red-team report & final review']
      }
    ]
  }
];

export const METHODOLOGY_STAGES: MethodologyStage[] = [
  {
    index: '01',
    title: 'Core Foundations',
    subtitle: 'Conceptual clarity before abstraction',
    description:
      'Every cohort starts with small live workshops focused on first principles—how memory behaves, how attention weights route context, or how relational planners choose an index. No blind copy-pasting from tutorials.',
    weeklyRhythm: '2 live concept sessions · 1 guided lab walkthrough · 1 Q&A clinic',
    deliverable: 'Annotated problem sets reviewed by practicing engineers',
    sampleLabel: 'Example · C++20 ownership check',
    sampleCode: `std::unique_ptr<Packet> parse_frame(std::span<const std::byte> raw) {
  if (raw.size() < kHeaderBytes) return nullptr;
  auto pkt = std::make_unique<Packet>();
  pkt->checksum = crc32(raw.subspan(0, raw.size() - 4));
  return pkt; // deterministic cleanup via RAII
}`,
    linkedCourseId: 'c-cpp-programming'
  },
  {
    index: '02',
    title: 'Guided Architecture Labs',
    subtitle: 'Build real modules every single week',
    description:
      'Mid-week labs mirror actual engineering tickets. You design schemas, test edge cases, benchmark queries, and commit clean pull requests that follow production repository conventions.',
    weeklyRhythm: 'Weekly repo assignment · Automated test checks · Peer review',
    deliverable: 'Tested feature branch matching specification benchmarks',
    sampleLabel: 'Example · PostgreSQL retention window query',
    sampleCode: `WITH cohort_activity AS (
  SELECT user_id,
         date_trunc('month', event_at) AS active_month,
         MIN(date_trunc('month', event_at))
           OVER (PARTITION BY user_id) AS signup_month
  FROM learning_events
)
SELECT signup_month, active_month, COUNT(DISTINCT user_id) AS learners
FROM cohort_activity
GROUP BY 1, 2
ORDER BY 1, 2;`,
    linkedCourseId: 'sql-database-management'
  },
  {
    index: '03',
    title: 'Applied Capstone Builds',
    subtitle: 'Deployed projects with measurable outcomes',
    description:
      'In the final weeks, learners integrate course tools into an original capstone application with documentation, reproducible tests, security checks, and performance measurements.',
    weeklyRhythm: 'Architecture spec sign-off · 2 build sprints · Live demo day',
    deliverable: 'Public portfolio repository + recorded engineering walkthrough',
    sampleLabel: 'Example · Grounded RAG response contract',
    sampleCode: `export interface GroundedAnswer {
  answer: string;
  citations: Array<{ sourceId: string; quote: string }>;
  latencyMs: number;
  confidence: 'high' | 'medium' | 'insufficient_context';
}`,
    linkedCourseId: 'generative-ai'
  },
  {
    index: '04',
    title: 'Code Review & Placement',
    subtitle: 'Senior feedback built for interviews',
    description:
      'Instructors run realistic technical defenses, mock system-design interviews, and portfolio reviews so you can articulate trade-offs clearly to hiring managers and engineering teams.',
    weeklyRhythm: '1-on-1 code audit · Mock technical screen · Resume clinic',
    deliverable: 'Interview-ready technical portfolio & verified completion dossier',
    sampleLabel: 'Example · Alert triage scoring gate',
    sampleCode: `def escalate_alert(score: float, asset_tier: str) -> str:
    if asset_tier == "critical" and score >= 0.72:
        return "page_oncall"
    if score >= 0.58:
        return "analyst_queue"
    return "archive_with_audit_log"`,
    linkedCourseId: 'cybersecurity-using-ai'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Priya Subramanian',
    role: 'Applied AI Engineer',
    company: 'Veridian Analytics',
    program: 'Generative AI',
    before: 'Worked as a backend analyst building manual reporting scripts.',
    outcome:
      'Used the RAG evaluation capstone to demonstrate grounded document retrieval in final interviews and transitioned into a full-time AI engineering role.',
    metric: 'Offer accepted 5 weeks post-cohort'
  },
  {
    name: 'Daniel Okafor',
    role: 'Backend Software Engineer',
    company: 'Kestrel Financial',
    program: 'Java Programming',
    before: 'Graduated with textbook syntax knowledge but no deployed APIs.',
    outcome:
      'Built and containerized a transactional Spring Boot ledger service with JUnit integration tests that directly anchored his technical panel walkthrough.',
    metric: '3 technical rounds cleared on first cycle'
  },
  {
    name: 'Neha Verma',
    role: 'Security Operations Engineer',
    company: 'Northbridge Cloud',
    program: 'Cybersecurity Using AI',
    before: 'Triaged repetitive phishing alerts manually on rotating SOC shifts.',
    outcome:
      'Adapted her automated log-summarization capstone internally, cutting initial triage time on her team and earning a promotion to Security Engineer.',
    metric: '62% faster initial alert triage'
  }
];

export const FAQS: FaqItem[] = [
  {
    question: 'Do I need prior coding experience to join?',
    answer:
      'Java Programming and Python Programming start from first principles and welcome beginners. C & C++ and SQL & Databases work well for motivated beginners and working developers alike. Generative AI and Cybersecurity Using AI assume basic comfort reading Python scripts.'
  },
  {
    question: 'Are all courses conducted completely online?',
    answer:
      'Yes. Every SKILLNIVA course is delivered 100% online with zero campus attendance required. You can join live online workshops, ask questions in real time, and submit projects directly from anywhere.'
  },
  {
    question: 'How are online classes and lab reviews scheduled?',
    answer:
      'Each track runs two live online 90-minute evening workshops per week (plus optional weekend office hours). Every session is recorded in high resolution within two hours, so learners across time zones or full-time jobs never fall behind.'
  },
  {
    question: 'What kind of certificate do graduates receive?',
    answer:
      'Graduates who pass their capstone defense receive a verified SKILLNIVA Engineering Certificate linked directly to their reviewed capstone repositories, architecture notes, and instructor evaluation summary.'
  },
  {
    question: 'What equipment or software do I need to participate?',
    answer:
      'A standard laptop or desktop with a modern web browser and stable internet connection is enough to get started. Step-by-step setup guides are provided for every language, database, and lab environment before week one.'
  },
  {
    question: 'How large is each online batch?',
    answer:
      'Online batches are capped at 28 learners per track so every pull request, database schema, and capstone design receives direct written feedback from your lead instructor and mentors.'
  }
];

export const LOGO_ASSET_PATH = '/assets/aistudio/skillniva_c949a471.jpeg';
