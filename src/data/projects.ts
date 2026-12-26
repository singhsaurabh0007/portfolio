export type ProjectTier = 'flagship' | 'secondary';

export interface ProjectCodeSnippet {
  title: string;
  file: string;
  language: string;
  code: string;
  explanation: string;
}

export interface ProjectArchitectureNode {
  id: string;
  label: string;
  sublabel: string;
  layer: number;
}

export interface ProjectItem {
  slug: string;
  title: string;
  tagline: string;
  shortDescription: string;
  tier: ProjectTier;
  year: string;
  role: string;
  category: string;
  repoUrl: string;
  liveUrl: string | null;
  status: string;
  accent: string;
  techStack: string[];
  stackGroups: { group: string; items: string[] }[];
  metrics: { label: string; value: string; note?: string }[];
  problemStatement: string;
  solution: string;
  implementedFeatures: string[];
  plannedOrLimitations: string[];
  challenges: { title: string; detail: string }[];
  codeSnippet: ProjectCodeSnippet;
  architectureSummary: string;
  architectureLayers: { title: string; tech: string; items: string[] }[];
  screenshot?: {
    src: string;
    alt: string;
    caption: string;
  };
  disclaimer?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'skillbridge-ai',
    title: 'SkillBridge AI',
    tagline: 'AI-Powered Skill Gap Analysis & Personalized Learning Platform',
    shortDescription:
      'Full-stack MERN platform that parses PDF resumes, compares skills against job descriptions using Levenshtein-based matching, and generates phased learning roadmaps via OpenRouter LLMs.',
    tier: 'flagship',
    year: '2026',
    role: 'Full-Stack Developer',
    category: 'MERN + Applied AI',
    repoUrl: 'https://github.com/singhsaurabh0007/SkillBridge-AI',
    liveUrl: null,
    status: 'Open Source · Local / Self-Hosted',
    accent: '#6366F1',
    techStack: [
      'React 19',
      'Vite 8',
      'Node.js',
      'Express 5',
      'MongoDB',
      'Mongoose 9',
      'JWT & bcrypt',
      'Multer & pdf-parse',
      'OpenRouter LLM API',
    ],
    stackGroups: [
      {
        group: 'Frontend',
        items: ['React 19', 'Vite 8', 'React Router v7', 'Axios', 'Vanilla CSS (Inter + JetBrains Mono)'],
      },
      {
        group: 'Backend & Persistence',
        items: ['Node.js', 'Express 5', 'MongoDB', 'Mongoose 9 (5 schemas)', 'express-validator'],
      },
      {
        group: 'Auth & Documents',
        items: ['JWT (7d expiry)', 'bcryptjs (12 salt rounds)', 'Multer (5 MB PDF cap)', 'pdf-parse v2'],
      },
      {
        group: 'AI Integration',
        items: [
          'OpenRouter REST API',
          'Primary: stepfun/step-3.5-flash:free',
          'Fallback: nvidia/nemotron-nano-9b-v2:free',
          '30s AbortController timeout',
        ],
      },
    ],
    metrics: [
      { label: 'Mongoose Schemas', value: '5', note: 'User, Resume, JobAnalysis, Roadmap, ResourceCache' },
      { label: 'API Route Groups', value: '5 + Health', note: 'auth, resumes, analysis, roadmap, resources' },
      { label: 'Match Similarity', value: '> 0.75', note: 'Levenshtein threshold for partial matches' },
      { label: 'LLM Resilience', value: '2 Models', note: 'Primary + automatic fallback on failure' },
    ],
    problemStatement:
      'Students and early-career engineers often struggle to tell why their resume falls short for a target role. Generic checklists ignore existing skills, project overlap, and partial terminology matches (e.g., “Node” vs “Node.js”).',
    solution:
      'SkillBridge AI combines deterministic PDF parsing and weighted skill matching with LLM-generated career guidance. Uploading a PDF extracts categorized skills and sections, compares them against any pasted job description using a transparent formula, and produces multi-phase roadmaps with curated learning resources cached in MongoDB.',
    implementedFeatures: [
      'JWT-based authentication with bcryptjs password hashing (12 salt rounds) and protected React routes',
      'PDF resume upload (Multer, 5 MB limit) with pdf-parse text extraction and regex-based section & skill dictionary parsing',
      'Skill gap analyzer scoring exact matches, Levenshtein partial matches (> 0.75 similarity), missing skills, and project tech bonus',
      'AI-powered resume summary, skill gap explanation, and 3-role recommendations via OpenRouter API',
      'Multi-phase career roadmap generator plus dedicated Beginner Roadmap mode (phases, projects, resources, interview prep)',
      'MongoDB ResourceCache model with compound unique index ({ skill, level }) to avoid redundant LLM calls',
      'Dashboard overview, analysis/roadmap history views, and user profile with target role preferences',
    ],
    plannedOrLimitations: [
      'No OCR pipeline yet — scanned/image-only PDFs without selectable text cannot be parsed',
      'No automated unit/integration test suite configured in backend package.json yet',
      'Live public deployment URL is not configured in the repository (runs locally via Vite + Node)',
      'Resource recommendations rely on LLM-generated links, so external URLs are not automatically verified',
    ],
    challenges: [
      {
        title: 'Deterministic vs. Fuzzy Skill Matching',
        detail:
          'Relying purely on LLM scoring produces inconsistent numbers across runs. Splitting matching into a deterministic weighted formula (core 60 + partial 20 − missing 15 + project bonus 15) keeps scores reproducible while reserving LLMs for narrative roadmaps and explanations.',
      },
      {
        title: 'Free-Tier LLM Reliability & Timeout Handling',
        detail:
          'Free OpenRouter endpoints occasionally rate-limit or return markdown-wrapped JSON. Built an AbortController 30s timeout, automatic fallback model retry, and safeParseJSON extraction to prevent API crashes.',
      },
      {
        title: 'Caching Repeated Resource Lookups',
        detail:
          'Added a ResourceCache schema indexed uniquely on (skill, level) so repeated queries for beginner/intermediate/advanced learning paths stay fast and reduce redundant AI calls.',
      },
    ],
    codeSnippet: {
      title: 'Weighted Match Score Formula (Verbatim)',
      file: 'backend/services/skillMatcher.js',
      language: 'javascript',
      code: `const totalJDSkills = jdSet.size || 1;

const coreSkillsScore = Math.round((matchedSkills.length / totalJDSkills) * 60);
const secondarySkillsScore = Math.round(
  (partialMatches.length / totalJDSkills) * 20
);
const missingPenalty = Math.round(
  (missingSkills.length / totalJDSkills) * 15
);

let projectBonus = 0;
if (projects && projects.length > 0) {
  const projectTechs = projects
    .flatMap((p) => (p.technologies || []).map((t) => t.toLowerCase()));
  const projectOverlap = projectTechs.filter((t) => jdSet.has(t)).length;
  projectBonus = Math.min(projectOverlap * 3, 15);
}

const totalScore = Math.max(
  0,
  Math.min(100, coreSkillsScore + secondarySkillsScore - missingPenalty + projectBonus)
);`,
      explanation:
        'Scoring is computed deterministically in Node.js before invoking the LLM, combining exact matches (60%), Levenshtein partial matches (20%), missing penalty (−15%), and overlapping project technologies (up to +15%).',
    },
    architectureSummary:
      'React 19 SPA communicates via Axios with an Express 5 REST API secured by JWT middleware. File uploads route through Multer to pdf-parse and the skill dictionary, results persist in MongoDB via Mongoose, and narrative AI requests flow through OpenRouter with primary/fallback failover.',
    architectureLayers: [
      {
        title: 'Client Layer (Vite + React 19)',
        tech: 'React Router v7 · Axios',
        items: ['Landing / Auth', 'Dashboard & History', 'Upload & Analyze', 'Roadmap & Beginner Mode'],
      },
      {
        title: 'API & Middleware (Express 5)',
        tech: 'JWT · express-validator · Multer',
        items: ['/api/auth', '/api/resumes', '/api/analysis', '/api/roadmap · /api/resources'],
      },
      {
        title: 'Core Services & AI Bridge',
        tech: 'pdf-parse · OpenRouter',
        items: ['resumeParser.js', 'skillMatcher.js (Levenshtein)', 'aiService.js (Primary + Fallback)', 'skillDictionary.js'],
      },
      {
        title: 'Persistence (MongoDB + Mongoose 9)',
        tech: '5 Collections',
        items: ['User', 'Resume', 'JobAnalysis', 'Roadmap', 'ResourceCache (skill + level index)'],
      },
    ],
  },
  {
    slug: 'resqroute',
    title: 'ResQRoute',
    tagline: 'Emergency Response & Evacuation Optimization System',
    shortDescription:
      'Hybrid C++17 graph routing engine and full-stack web dashboard operating on real OpenStreetMap road networks for Indian cities—featuring Dijkstra, A*, Dinic’s Max Flow, Min Cut, and live traffic simulation.',
    tier: 'flagship',
    year: '2026',
    role: 'Creator & Full-Stack / C++ Developer',
    category: 'C++17 · Graph Algorithms · Full-Stack',
    repoUrl: 'https://github.com/singhsaurabh0007/ResQRoute',
    liveUrl: null,
    status: 'Open Source · C++17 + Node + Postgres + React',
    accent: '#3B82F6',
    techStack: [
      'C++17',
      'CMake',
      'Dijkstra',
      'A* (Haversine)',
      "Dinic's Max Flow",
      'Min Cut (BFS)',
      'Node.js + Express',
      'JSON-RPC IPC',
      'PostgreSQL 17',
      'React 18 + Leaflet',
      'OpenStreetMap',
    ],
    stackGroups: [
      {
        group: 'C++17 Algorithm Engine',
        items: ['CMake', 'Custom XML OSMParser', 'Graph (Adjacency List)', 'SpatialIndex (200×200 Grid)', 'Catch2 Unit Tests'],
      },
      {
        group: 'Graph Algorithms',
        items: ["Dijkstra O((V+E) log V)", 'A* (Haversine / 100 km/h heuristic)', "Dinic's Max Flow", 'Residual Graph Min Cut BFS'],
      },
      {
        group: 'Backend & IPC',
        items: ['Node.js + Express 4', 'Newline-delimited JSON-RPC (stdin/stdout)', 'PostgreSQL 17 (pg)', 'helmet & express-rate-limit'],
      },
      {
        group: 'Frontend & Map Data',
        items: ['React 18 + Vite 5', 'Leaflet.js + react-leaflet', 'OpenStreetMap (Overpass API)', 'Nominatim Geocoding'],
      },
    ],
    metrics: [
      { label: 'Chandigarh Graph', value: '71,656', note: 'Nodes in captured app screenshot (179,054 edges)' },
      { label: 'Captured Dijkstra', value: '15.01 ms', note: '29.74 km route, 46,573 nodes explored' },
      { label: 'Sonipat Sample', value: '4.83 vs 12.41 ms', note: 'A* vs Dijkstra documented in docs/benchmarking.md' },
      { label: 'Spatial Grid', value: '200×200', note: 'Fast lat/lon → nearest road node snapping' },
    ],
    problemStatement:
      'Emergency dispatch and city evacuation require sub-second routing over tens of thousands of road intersections, dynamic congestion updates, road closures, and bottleneck identification—where naive JavaScript graph traversal quickly hits performance limits.',
    solution:
      'ResQRoute isolates heavy graph computation inside a persistent C++17 process that holds the OpenStreetMap road network in memory. The Express backend bridges requests over newline-delimited JSON-RPC stdin/stdout IPC while persisting incidents, ambulances, hospitals, and traffic events in PostgreSQL 17 and rendering live routes on Leaflet.',
    implementedFeatures: [
      'Custom C++17 OSM XML parser (no external XML dependency) handling highway ways, one-way rules, and road speeds',
      'Persistent C++ engine process communicating via newline-delimited JSON-RPC over stdin/stdout with request ID tracking & timeouts',
      'Dijkstra & A* shortest-path algorithms with dynamic traffic multipliers and blocked-road handling',
      'Admissible Haversine distance heuristic divided by MAX_SPEED (100 km/h) guaranteeing optimal A* routes',
      'Dinic’s Maximum Flow and residual-graph BFS Min Cut for evacuation throughput & bottleneck road detection',
      '200×200 grid-based SpatialIndex for fast snapping of map clicks to the nearest road network node',
      'Emergency dispatch, ambulance fleet, hospital bed registry, traffic simulation, and OSM city importer panels',
      'Catch2 unit tests covering Graph, Dijkstra, A*, MaxFlow, and MinCut modules',
    ],
    plannedOrLimitations: [
      'No hosted live deployment yet — requires local C++ engine build, Node.js backend, and PostgreSQL 17 database',
      'Traffic simulation uses manual congestion multipliers rather than live GPS/traffic feeds',
      'Memory usage is not reported in benchmarks due to lack of portable C++ memory querying',
      'Benchmark comparison shown below reflects documented output from docs/benchmarking.md (Sonipat) plus the actual Chandigarh app screenshot',
    ],
    challenges: [
      {
        title: 'Avoiding Per-Request Graph Reloads',
        detail:
          'Parsing 70K+ OSM nodes on every HTTP request would ruin latency. Spawning a persistent C++17 child process via Node child_process keeps the graph warm in RAM and handles concurrent JSON-RPC commands using a Map of pending request IDs.',
      },
      {
        title: 'Keeping A* Strictly Admissible with Traffic Weights',
        detail:
          'Edge optimization targets travel time (distance / speed × trafficFactor). Dividing great-circle Haversine distance by the maximum possible road speed (100 km/h) guarantees h(u) never overestimates true travel time.',
      },
      {
        title: 'Fast Map-Click Snapping on Dense City Graphs',
        detail:
          'Linearly scanning 71,656 nodes on every click is wasteful. Built a 200×200 grid SpatialIndex mapping latitude/longitude coordinates directly into candidate buckets.',
      },
    ],
    codeSnippet: {
      title: 'Persistent C++ Engine IPC Bridge (Verbatim)',
      file: 'backend/src/engine.js',
      language: 'javascript',
      code: `const args = osmDataPath ? [osmDataPath] : [];
this.process = spawn(enginePath, args, {
    stdio: ['pipe', 'pipe', 'pipe']
});

this.process.stdout.setEncoding('utf8');
this.process.stdout.on('data', (chunk) => this._onData(chunk));
// ...
const msg = JSON.parse(line);
if (!this.ready && msg.status === 'ready') {
    this.ready = true;
    this.emit('ready', msg);
    continue;
}
const id = msg.id;
if (id !== undefined && this.pending.has(id)) {
    const { resolve, reject, timer } = this.pending.get(id);
    this.pending.delete(id);
    clearTimeout(timer);
}`,
      explanation:
        'Node.js keeps the compiled C++17 engine alive and exchanges newline-delimited JSON messages over stdin/stdout, matching responses by request ID.',
    },
    architectureSummary:
      'React 18 + Leaflet sends REST requests to Express 4 (port 3001). Express persists operational records in PostgreSQL 17 and dispatches routing, traffic, and evacuation commands over stdin/stdout JSON-RPC to the persistent C++17 algorithm engine preloaded with OpenStreetMap road data.',
    architectureLayers: [
      {
        title: 'Frontend (React 18 + Vite + Leaflet)',
        tech: 'Interactive Map Dashboard',
        items: ['MapView & ComparePanel', 'EmergencyPanel & HospitalPanel', 'EvacuationPanel & TrafficPanel', 'BenchmarkPanel & OsmImportPanel'],
      },
      {
        title: 'Backend (Node.js + Express 4)',
        tech: 'REST API · PostgreSQL 17',
        items: ['/api/route · /api/traffic', '/api/emergencies · /api/ambulances', '/api/hospitals · /api/evacuation', 'EngineClient (JSON-RPC IPC)'],
      },
      {
        title: 'Algorithm Engine (C++17 + CMake)',
        tech: 'In-Memory OSM Road Graph',
        items: ['Dijkstra & A* (Haversine)', "Dinic's Max Flow & Min Cut", 'SpatialIndex (200×200 grid)', 'OSMParser & TrafficModel'],
      },
    ],
    screenshot: {
      src: '/images/resqroute-overview.png',
      alt: 'ResQRoute live Chandigarh road network screenshot showing 71,656 nodes and Dijkstra route calculation',
      caption:
        'Actual screenshot from ResQRoute repository (docs/screenshots/app-overview.png): Chandigarh OSM graph (71,656 nodes, 179,054 edges, 23.6 MB) computing a 29.74 km route with Dijkstra (46,573 nodes explored, 15.01 ms).',
    },
  },
  {
    slug: 'smart-library-system-cpp',
    title: 'Smart Library Management System',
    tagline: 'Clean Layered OOP Library CLI in Modern C++17',
    shortDescription:
      'Modular C++17 command-line library management system structured with Model–Storage–Repository–Service separation, abstract storage interfaces, and JSON persistence via nlohmann/json.',
    tier: 'secondary',
    year: '2026',
    role: 'Sole Developer',
    category: 'C++17 · OOP Architecture',
    repoUrl: 'https://github.com/singhsaurabh0007/smart-library-system-cpp',
    liveUrl: null,
    status: 'Open Source · C++17 CLI',
    accent: '#8B5CF6',
    techStack: ['C++17', 'CMake', 'nlohmann/json', 'OOP Design', 'CLI'],
    stackGroups: [
      { group: 'Core Language & Build', items: ['C++17', 'CMake (>= 3.10)', 'Standard smart pointers (std::shared_ptr)'] },
      { group: 'Persistence & Docs', items: ['nlohmann/json (single-header)', 'JSON data files (books, loans, users)', 'SRS.md & design.md'] },
    ],
    metrics: [
      { label: 'Architecture', value: '4 Layers', note: 'Model → Storage → Repository → Service' },
      { label: 'CLI Operations', value: '5 Menu Items', note: 'Add, List, Borrow, Return, Exit' },
      { label: 'C++ Standard', value: 'C++17', note: 'Configured in CMakeLists.txt' },
      { label: 'Persistence', value: 'JSON', note: 'Decoupled behind IStorage interface' },
    ],
    problemStatement:
      'Student C++ management systems frequently cram file I/O, menu logic, and business rules into a single monolithic main.cpp, making storage swaps or feature extensions painful.',
    solution:
      'Built a clean layered architecture in C++17 that isolates JSON serialization behind an abstract IStorage interface, encapsulates entity persistence in repositories, and centralizes borrow/return workflows inside LibraryService.',
    implementedFeatures: [
      'Abstract IStorage interface implemented by JsonStorage using single-header nlohmann/json',
      'Shared pointer dependency injection wiring JsonStorage into BookRepository and LoanRepository',
      'Add Book operation storing id, title, author, category, and initial availability state',
      'List Books displaying all stored records with live Available / Borrowed status',
      'Borrow Book recording loan metadata (loanId, bookId, userId, borrowDate, dueDate) and toggling availability to false',
      'Return Book updating book availability status back to true',
    ],
    plannedOrLimitations: [
      'UserRepository header/implementation and users.json exist in the repo, but user management is not yet exposed in the interactive CLI menu',
      'Input validation for duplicate IDs, non-existent book borrows, or invalid stream inputs is minimal',
      'Console-based CLI application with no GUI or REST interface',
    ],
    challenges: [
      {
        title: 'Decoupling Persistence from Domain Logic',
        detail:
          'Introducing the abstract IStorage interface allowed repositories and LibraryService to stay completely unaware of JSON file details, enabling future migration to SQLite without rewriting service code.',
      },
      {
        title: 'Coordinating Book & Loan Repositories',
        detail:
          'LibraryService coordinates both LoanRepository (logging borrow records) and BookRepository (updating availability flag) during borrow workflows.',
      },
    ],
    codeSnippet: {
      title: 'Dependency Injection in main.cpp (Verbatim)',
      file: 'src/main.cpp',
      language: 'cpp',
      code: `std::shared_ptr<IStorage> storage =
    std::make_shared<JsonStorage>();

BookRepository bookRepo(storage, "../data/books.json");
LoanRepository loanRepo(storage, "../data/loans.json");

LibraryService service(bookRepo, loanRepo);`,
      explanation:
        'Uses std::shared_ptr<IStorage> for polymorphic storage injection across repositories, keeping LibraryService focused strictly on domain operations.',
    },
    architectureSummary:
      'Menu-driven CLI (main.cpp) delegates operations to LibraryService, which coordinates BookRepository and LoanRepository backed by an abstract IStorage interface implemented via JsonStorage (nlohmann/json).',
    architectureLayers: [
      { title: 'Presentation Layer', tech: 'CLI', items: ['src/main.cpp menu loop'] },
      { title: 'Service Layer', tech: 'Business Rules', items: ['LibraryService (addBook, listBooks, borrowBook, returnBook)'] },
      { title: 'Repository Layer', tech: 'Data Access', items: ['BookRepository', 'LoanRepository', 'UserRepository (scaffolded)'] },
      { title: 'Storage & Models', tech: 'C++17 · JSON', items: ['IStorage → JsonStorage', 'Book, Loan, User models', 'data/*.json'] },
    ],
  },
  {
    slug: 'event-notification-system',
    title: 'Event-Driven Notification System',
    tagline: 'Asynchronous Pub-Sub Backend with Spring Boot & Java 17',
    shortDescription:
      'Spring Boot backend demonstrating decoupled event-driven workflows using Spring Application Events, @EnableAsync, and the Observer pattern to dispatch order notifications asynchronously.',
    tier: 'secondary',
    year: '2026',
    role: 'Backend Developer',
    category: 'Java 17 · Spring Boot',
    repoUrl: 'https://github.com/singhsaurabh0007/Event-Notification-System',
    liveUrl: null,
    status: 'Open Source · Architectural Demo',
    accent: '#10B981',
    techStack: ['Java 17', 'Spring Boot', 'Spring Web', 'Spring Events', '@Async', 'Maven'],
    stackGroups: [
      { group: 'Runtime & Framework', items: ['Java 17', 'Spring Boot', 'Spring Web (Embedded Tomcat)', 'Maven'] },
      { group: 'Architecture Pattern', items: ['Publisher–Subscriber (Observer)', 'Spring ApplicationEventPublisher', '@EnableAsync / @Async', '@EventListener'] },
    ],
    metrics: [
      { label: 'Core Endpoint', value: 'POST /orders/place', note: 'Accepts email & phone query params' },
      { label: 'Pattern', value: 'Pub-Sub', note: 'Spring Application Events + @Async' },
      { label: 'Java Version', value: 'Java 17', note: 'Built & packaged with Maven' },
      { label: 'Dispatch Channels', value: '2', note: 'EmailService & SmsService (simulated)' },
    ],
    problemStatement:
      'Tightly coupling order creation with synchronous email/SMS dispatch makes core business APIs slow, brittle, and hard to extend when adding new notification channels.',
    solution:
      'Separated order placement from notification handling using Spring’s ApplicationEventPublisher and an @Async @EventListener component, enabling immediate HTTP responses while independent services process the OrderPlacedEvent.',
    implementedFeatures: [
      'REST endpoint POST /orders/place accepting customer email and phone parameters',
      'OrderService generating a unique UUID orderId and publishing an immutable-style OrderPlacedEvent',
      '@EnableAsync enabled on EventNotificationApplication for non-blocking listener execution',
      'NotificationListener annotated with @Async and @EventListener consuming OrderPlacedEvent independently',
      'Dedicated EmailService and SmsService beans cleanly separated from OrderService',
    ],
    plannedOrLimitations: [
      'EmailService and SmsService currently simulate delivery via System.out.println rather than SMTP/Twilio integration',
      'Uses in-process Spring Application Events — not yet backed by a durable message broker (e.g., Kafka or RabbitMQ)',
      'No custom ThreadPoolTaskExecutor config, retry policy, or dead-letter handling yet',
    ],
    challenges: [
      {
        title: 'Decoupling Core Business Flow from Side Effects',
        detail:
          'OrderService holds zero references to EmailService or SmsService—it only depends on ApplicationEventPublisher, keeping the order flow clean and extensible for future listeners.',
      },
      {
        title: 'Avoiding Blocking HTTP Requests',
        detail:
          'Pairing @EnableAsync with @EventListener keeps order confirmation responses immediate while notification work executes asynchronously.',
      },
    ],
    codeSnippet: {
      title: 'Async Event Listener (Verbatim)',
      file: 'listener/NotificationListener.java',
      language: 'java',
      code: `@Component
public class NotificationListener {

    private final EmailService emailService;
    private final SmsService smsService;

    public NotificationListener(EmailService emailService, SmsService smsService) {
        this.emailService = emailService;
        this.smsService = smsService;
    }

    @Async
    @EventListener
    public void handleOrderPlaced(OrderPlacedEvent event) {
        emailService.sendEmail(event.getEmail(), event.getOrderId());
        smsService.sendSms(event.getPhone(), event.getOrderId());
    }
}`,
      explanation:
        'Listens for OrderPlacedEvent asynchronously so order creation returns immediately without waiting on downstream notification dispatch.',
    },
    architectureSummary:
      'Clean layered Spring Boot pipeline: OrderController receives REST requests, OrderService generates a UUID and publishes OrderPlacedEvent via ApplicationEventPublisher, and NotificationListener executes EmailService and SmsService asynchronously.',
    architectureLayers: [
      { title: 'Controller', tech: 'Spring Web', items: ['POST /orders/place (OrderController)'] },
      { title: 'Service & Publisher', tech: 'ApplicationEventPublisher', items: ['OrderService → UUID orderId', 'Publishes OrderPlacedEvent'] },
      { title: 'Async Listener', tech: '@Async · @EventListener', items: ['NotificationListener.handleOrderPlaced()'] },
      { title: 'Notification Services', tech: 'Simulated Dispatch', items: ['EmailService (console log)', 'SmsService (console log)'] },
    ],
  },
  {
    slug: 'heartify',
    title: 'Heartify',
    tagline: 'Heart Disease Risk Screening & Prevention Web App (Team Project)',
    shortDescription:
      'Team-built Flask and Scikit-learn web application assessing 21 health indicators with a RandomForestClassifier, paired with prevention guides and hospital/cardiologist directory pages.',
    tier: 'secondary',
    year: '2025',
    role: 'Frontend Developer (Team of 4)',
    category: 'Flask · ML Prototype · Team Project',
    repoUrl: 'https://github.com/singhsaurabh0007/Heartify',
    liveUrl: null,
    status: 'Academic Team Project · Render Config',
    accent: '#0EA5E9',
    techStack: ['HTML / CSS / JS', 'Flask 3.1', 'Python', 'Scikit-learn 1.6', 'NumPy', 'Gunicorn'],
    stackGroups: [
      { group: 'Frontend (My Role)', items: ['HTML5 / CSS3 / JavaScript', '11 Jinja HTML templates', 'AJAX prediction submission', 'Responsive prevention pages'] },
      { group: 'Backend & ML (Team)', items: ['Flask 3.1.0 + Gunicorn', 'NumPy', 'Scikit-learn 1.6.1 (RandomForestClassifier)', 'Serialized model.pkl & scaler.pkl'] },
    ],
    metrics: [
      { label: 'Input Features', value: '21', note: 'Health & lifestyle indicators scaled via scaler.pkl' },
      { label: 'HTML Templates', value: '11 Pages', note: 'Prediction, diet, BP, stress, cardiologists, etc.' },
      { label: 'My Role', value: 'Frontend', note: 'Team of 4 (ML/Flask handled by teammates)' },
      { label: 'Deployment Config', value: 'Render', note: 'Procfile & render.yaml present in repo' },
    ],
    problemStatement:
      'Users looking for accessible cardiovascular health awareness often encounter either dense medical literature or bare prediction forms without practical lifestyle guidance.',
    solution:
      'Heartify pairs a 21-feature ML screening form backed by Flask and a serialized Scikit-learn model with educational pages covering heart-healthy diet, blood pressure monitoring, physical activity, stress management, and a directory of cardiologists and hospitals.',
    implementedFeatures: [
      '21-feature screening input form (HighBP, HighChol, BMI, Smoker, Diabetes, PhysActivity, GenHlth, Age, etc.)',
      'Flask backend supporting both AJAX JSON responses (X-Requested-With) and server-rendered template results',
      'Feature scaling pipeline using serialized scaler.pkl prior to RandomForestClassifier inference',
      'Dedicated educational templates: diet, blood pressure, physical activity, stress management, types, prevention',
      'Cardiologist & hospital directory page plus /health endpoint and Render deployment config',
    ],
    plannedOrLimitations: [
      'Academic prototype only — NOT clinically validated and NOT medical advice or a diagnostic tool',
      'The repository records a reported training metric in accuracy.txt (98.28% RandomForestClassifier), which is not independently validated on clinical cohorts',
      'CSV-based data handling mentioned in README rather than a production relational database',
      'Collaborative team build: Saurabh focused on building the HTML/CSS/JS frontend pages',
    ],
    challenges: [
      {
        title: 'Structuring 21 Health Inputs Without Overwhelming Users',
        detail:
          'Organizing twenty-one numerical and categorical clinical indicators into a readable, approachable frontend form paired with supporting prevention pages.',
      },
      {
        title: 'Supporting Both Form POST and AJAX Flows',
        detail:
          'The Flask endpoint checks X-Requested-With to return JSON for asynchronous UI updates while retaining standard server-rendered fallback behavior.',
      },
    ],
    codeSnippet: {
      title: '21-Feature Prediction Pipeline (Verbatim)',
      file: 'app.py',
      language: 'python',
      code: `features = [cast(request.form.get(name, 0)) for name, cast in FEATURE_SPECS]
features_array = np.array([features])
features_scaled = scaler.transform(features_array)

prediction = model.predict(features_scaled)[0]
result = (
    "Likely to have heart disease Please consult your doctor"
    if prediction == 1
    else "Unlikely to have heart disease"
)`,
      explanation:
        'Casts 21 ordered form features, applies the pre-fitted scaler.pkl transformation, and returns a screening message via JSON or Jinja template.',
    },
    architectureSummary:
      'Multi-page HTML/CSS/JS frontend rendered via Flask 3.1 submits 21 health indicators to /predict. The backend scales inputs with NumPy + scaler.pkl and runs inference with model.pkl (RandomForestClassifier).',
    architectureLayers: [
      { title: 'Frontend Templates (My Role)', tech: 'HTML · CSS · JS', items: ['homepage & user_interface2', 'diet, blood-pressure, stress-management', 'physical-activity, cardiologist, types'] },
      { title: 'Web Server', tech: 'Flask 3.1 · Gunicorn', items: ['GET/POST /predict', 'Page routing aliases', 'GET /health'] },
      { title: 'ML Inference Layer (Team)', tech: 'Scikit-learn · NumPy', items: ['21-feature FEATURE_SPECS', 'scaler.pkl transform', 'model.pkl (RandomForestClassifier)'] },
    ],
    disclaimer:
      'Academic Prototype Disclaimer: Heartify is a student team project built for educational demonstration only. Although accuracy.txt in the repository logs a RandomForestClassifier score of 98.28%, the model is not clinically validated and must never be used for medical diagnosis or treatment decisions.',
  },
];

export const FLAGSHIP_PROJECTS = PROJECTS.filter((p) => p.tier === 'flagship');
export const SECONDARY_PROJECTS = PROJECTS.filter((p) => p.tier === 'secondary');

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

/**
 * Sample benchmark output documented verbatim in ResQRoute/docs/benchmarking.md
 * for the Sonipat (~27,722 nodes, ~69,542 edges) OSM road network.
 */
export const RESQROUTE_BENCHMARK_SAMPLE = {
  city: 'Sonipat (Documented Sample)',
  source: 'ResQRoute/docs/benchmarking.md',
  graphNodes: 27722,
  graphEdges: 69542,
  distanceM: 5420.2,
  travelTimeS: 498.1,
  dijkstra: {
    algorithm: 'Dijkstra',
    executionTimeMs: 12.41,
    nodesExplored: 18342,
  },
  astar: {
    algorithm: 'A* (Haversine)',
    executionTimeMs: 4.83,
    nodesExplored: 6421,
  },
  chandigarhScreenshot: {
    city: 'Chandigarh (Actual Screenshot)',
    source: 'ResQRoute/docs/screenshots/app-overview.png',
    graphNodes: 71656,
    graphEdges: 179054,
    distanceKm: 29.74,
    estTime: '25m 28s',
    algorithm: 'Dijkstra',
    nodesExplored: 46573,
    executionTimeMs: 15.01,
  },
};
