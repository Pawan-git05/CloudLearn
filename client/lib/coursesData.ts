// Central course data — unified, no degree-based categorization
export type CourseType = 'coding' | 'theory' | 'mixed';
export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';
export type TopicLevel = 'Easy' | 'Medium' | 'Hard';
export type Category = 'Core CS' | 'Programming' | 'Web & Mobile' | 'AI & Data' | 'Security & Infrastructure';

export interface VideoResource {
  id: string;
  title: string;
  youtubeId: string;
  duration: string;
}

export interface NoteResource {
  id: string;
  title: string;
  type: 'PDF' | 'DOC';
  size: string;
  url: string;
}

export interface PYQ {
  id: string;
  title: string;
  year: string;
  url: string;
}

export interface Topic {
  id: string;
  title: string;
  description: string;
  level: TopicLevel;
  videos: VideoResource[];
  notes: NoteResource[];
  pyqs: PYQ[];
}

export interface Course {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  icon: string;        // lucide icon name
  category: Category;
  difficulty: Difficulty;
  type: CourseType;
  topics: Topic[];
  playlistUrl?: string;
  color: string;       // accent color class
  popular?: boolean;
}

export const COURSES: Course[] = [
  {
    id: 'dsa',
    title: 'Data Structures & Algorithms',
    shortTitle: 'DSA',
    description: 'Master arrays, linked lists, trees, graphs, sorting, searching, DP, and competitive programming patterns.',
    icon: 'Blocks',
    category: 'Programming',
    difficulty: 'Intermediate',
    type: 'coding',
    color: 'from-orange-500 to-red-500',
    popular: true,
    playlistUrl: 'https://www.youtube.com/playlist?list=PLDzeHZWIZsTryvtXdMr6rPh4IDexB5NIA',
    topics: [
      {
        id: 'dsa-arrays', title: 'Arrays & Strings', description: 'Traversals, sliding window, two pointers', level: 'Easy',
        videos: [
          { id: 'v1', title: 'Introduction to Arrays', youtubeId: 'NTHVTY6w2Co', duration: '28:15' },
          { id: 'v2', title: 'Sliding Window Technique', youtubeId: 'EHCGAZBbB88', duration: '35:42' },
        ],
        notes: [{ id: 'n1', title: 'Arrays Cheat Sheet', type: 'PDF', size: '1.2 MB', url: '#' }],
        pyqs: [{ id: 'p1', title: 'Arrays PYQ Set 2024', year: '2024', url: '#' }],
      },
      {
        id: 'dsa-ll', title: 'Linked Lists', description: 'Singly, doubly, circular linked lists & operations', level: 'Easy',
        videos: [{ id: 'v3', title: 'Linked List Basics', youtubeId: 'Nq7ok-OyEpg', duration: '42:10' }],
        notes: [{ id: 'n2', title: 'Linked List Notes', type: 'PDF', size: '800 KB', url: '#' }],
        pyqs: [],
      },
      {
        id: 'dsa-trees', title: 'Trees & BST', description: 'Binary trees, BST, AVL, traversals', level: 'Medium',
        videos: [{ id: 'v4', title: 'Binary Tree Traversals', youtubeId: '_ANrF3FJm7I', duration: '38:20' }],
        notes: [], pyqs: [],
      },
      {
        id: 'dsa-graphs', title: 'Graphs', description: 'BFS, DFS, shortest path, MST algorithms', level: 'Hard',
        videos: [{ id: 'v5', title: 'Graph BFS & DFS', youtubeId: 'pcKY4hjDrxk', duration: '45:30' }],
        notes: [], pyqs: [],
      },
      {
        id: 'dsa-dp', title: 'Dynamic Programming', description: 'Memoization, tabulation, classic DP patterns', level: 'Hard',
        videos: [{ id: 'v6', title: 'DP Introduction', youtubeId: 'nqowUJzG-iM', duration: '52:00' }],
        notes: [], pyqs: [],
      },
    ],
  },
  {
    id: 'cn',
    title: 'Computer Networks',
    shortTitle: 'CN',
    description: 'OSI & TCP/IP models, protocols, routing, socket programming, and network security fundamentals.',
    icon: 'Network',
    category: 'Core CS',
    difficulty: 'Intermediate',
    type: 'theory',
    color: 'from-blue-500 to-cyan-500',
    popular: true,
    playlistUrl: 'https://www.youtube.com/playlist?list=PLxCzCOWd7aiGFBD2-2joCpWOLUrDLvVV_',
    topics: [
      {
        id: 'cn-osi', title: 'OSI Model', description: 'All 7 layers explained in depth', level: 'Easy',
        videos: [{ id: 'cv1', title: 'OSI Model Explained', youtubeId: 'vv4y_uOneC0', duration: '32:15' }],
        notes: [{ id: 'cn1', title: 'OSI Model Notes', type: 'PDF', size: '1.5 MB', url: '#' }],
        pyqs: [{ id: 'cp1', title: 'CN PYQ 2024', year: '2024', url: '#' }],
      },
      {
        id: 'cn-tcp', title: 'TCP/IP Protocol Suite', description: 'TCP, UDP, IP, ICMP & handshakes', level: 'Medium',
        videos: [{ id: 'cv2', title: 'TCP vs UDP', youtubeId: 'uwoD5YsGACg', duration: '25:00' }],
        notes: [], pyqs: [],
      },
      {
        id: 'cn-routing', title: 'Routing & Switching', description: 'RIP, OSPF, BGP routing protocols', level: 'Hard',
        videos: [], notes: [], pyqs: [],
      },
    ],
  },
  {
    id: 'os',
    title: 'Operating Systems',
    shortTitle: 'OS',
    description: 'Process management, memory management, file systems, deadlocks, and CPU scheduling algorithms.',
    icon: 'Cpu',
    category: 'Core CS',
    difficulty: 'Intermediate',
    type: 'mixed',
    color: 'from-purple-500 to-violet-500',
    popular: true,
    playlistUrl: 'https://www.youtube.com/playlist?list=PLxCzCOWd7aiGz9donHRrE9I3Mwn6XdP8p',
    topics: [
      {
        id: 'os-process', title: 'Process Management', description: 'Process lifecycle, PCB, scheduling', level: 'Easy',
        videos: [{ id: 'ov1', title: 'Process & Threads', youtubeId: 'OrM7nZcxXZU', duration: '40:00' }],
        notes: [{ id: 'on1', title: 'Process Management Notes', type: 'PDF', size: '2.1 MB', url: '#' }],
        pyqs: [],
      },
      {
        id: 'os-memory', title: 'Memory Management', description: 'Paging, segmentation, virtual memory', level: 'Medium',
        videos: [], notes: [], pyqs: [],
      },
      {
        id: 'os-deadlock', title: 'Deadlocks', description: 'Detection, prevention, avoidance strategies', level: 'Hard',
        videos: [], notes: [], pyqs: [],
      },
    ],
  },
  {
    id: 'dbms',
    title: 'Database Management Systems',
    shortTitle: 'DBMS',
    description: 'Relational model, SQL, normalization, transactions, indexing, and NoSQL concepts.',
    icon: 'Database',
    category: 'Core CS',
    difficulty: 'Intermediate',
    type: 'mixed',
    color: 'from-emerald-500 to-green-500',
    popular: true,
    topics: [
      {
        id: 'dbms-sql', title: 'SQL Fundamentals', description: 'DDL, DML, joins, subqueries', level: 'Easy',
        videos: [{ id: 'dv1', title: 'SQL Crash Course', youtubeId: 'HXV3zeQKqGY', duration: '65:00' }],
        notes: [{ id: 'dn1', title: 'SQL Cheat Sheet', type: 'PDF', size: '900 KB', url: '#' }],
        pyqs: [],
      },
      {
        id: 'dbms-norm', title: 'Normalization', description: '1NF to BCNF with examples', level: 'Medium',
        videos: [], notes: [], pyqs: [],
      },
      {
        id: 'dbms-txn', title: 'Transactions & Concurrency', description: 'ACID, locks, isolation levels', level: 'Hard',
        videos: [], notes: [], pyqs: [],
      },
    ],
  },
  {
    id: 'oop',
    title: 'Object-Oriented Programming',
    shortTitle: 'OOP',
    description: 'Classes, inheritance, polymorphism, abstraction, encapsulation in C++ and Java.',
    icon: 'Box',
    category: 'Programming',
    difficulty: 'Beginner',
    type: 'coding',
    color: 'from-pink-500 to-rose-500',
    topics: [
      {
        id: 'oop-basics', title: 'OOP Fundamentals', description: 'Classes, objects, constructors', level: 'Easy',
        videos: [{ id: 'oov1', title: 'OOP in Java', youtubeId: 'bSrm9RXwBaI', duration: '48:00' }],
        notes: [], pyqs: [],
      },
      {
        id: 'oop-inherit', title: 'Inheritance & Polymorphism', description: 'Method overriding, abstract classes', level: 'Medium',
        videos: [], notes: [], pyqs: [],
      },
    ],
  },
  {
    id: 'webdev',
    title: 'Web Development',
    shortTitle: 'Web Dev',
    description: 'HTML, CSS, JavaScript, React, Node.js, Next.js — full-stack web development from zero to hero.',
    icon: 'Globe',
    category: 'Web & Mobile',
    difficulty: 'Beginner',
    type: 'coding',
    color: 'from-sky-500 to-blue-500',
    popular: true,
    topics: [
      {
        id: 'web-html', title: 'HTML & CSS', description: 'Semantic HTML, Flexbox, Grid, responsive design', level: 'Easy',
        videos: [{ id: 'wv1', title: 'HTML CSS Full Course', youtubeId: 'mU6anWqZJcc', duration: '120:00' }],
        notes: [], pyqs: [],
      },
      {
        id: 'web-js', title: 'JavaScript', description: 'ES6+, DOM, async/await, closures', level: 'Medium',
        videos: [], notes: [], pyqs: [],
      },
      {
        id: 'web-react', title: 'React & Next.js', description: 'Components, hooks, SSR, App Router', level: 'Hard',
        videos: [], notes: [], pyqs: [],
      },
    ],
  },
  {
    id: 'aiml',
    title: 'AI & Machine Learning',
    shortTitle: 'AI/ML',
    description: 'Regression, classification, neural networks, deep learning with Python, TensorFlow & PyTorch.',
    icon: 'Brain',
    category: 'AI & Data',
    difficulty: 'Advanced',
    type: 'mixed',
    color: 'from-amber-500 to-orange-500',
    popular: true,
    topics: [
      {
        id: 'ml-basics', title: 'ML Fundamentals', description: 'Supervised, unsupervised learning basics', level: 'Medium',
        videos: [{ id: 'mv1', title: 'ML Roadmap', youtubeId: 'i_LwzRVP7bg', duration: '22:00' }],
        notes: [], pyqs: [],
      },
      {
        id: 'ml-dl', title: 'Deep Learning', description: 'CNNs, RNNs, transformers', level: 'Hard',
        videos: [], notes: [], pyqs: [],
      },
    ],
  },
  {
    id: 'cybersec',
    title: 'Cyber Security',
    shortTitle: 'CyberSec',
    description: 'Ethical hacking, cryptography, network security, penetration testing, and OWASP top 10.',
    icon: 'Shield',
    category: 'Security & Infrastructure',
    difficulty: 'Advanced',
    type: 'theory',
    color: 'from-red-600 to-rose-600',
    topics: [
      {
        id: 'sec-crypto', title: 'Cryptography', description: 'Symmetric, asymmetric encryption, hashing', level: 'Medium',
        videos: [], notes: [], pyqs: [],
      },
      {
        id: 'sec-netsec', title: 'Network Security', description: 'Firewalls, IDS/IPS, VPN, SSL/TLS', level: 'Hard',
        videos: [], notes: [], pyqs: [],
      },
    ],
  },
  {
    id: 'sysdesign',
    title: 'System Design',
    shortTitle: 'Sys Design',
    description: 'Designing scalable distributed systems — load balancers, caching, databases, microservices.',
    icon: 'Server',
    category: 'Core CS',
    difficulty: 'Advanced',
    type: 'theory',
    color: 'from-slate-500 to-zinc-600',
    topics: [
      {
        id: 'sd-basics', title: 'System Design Basics', description: 'Scalability, latency, throughput', level: 'Medium',
        videos: [{ id: 'sv1', title: 'System Design Primer', youtubeId: 'FSR1s2b-l_I', duration: '55:00' }],
        notes: [], pyqs: [],
      },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud Computing',
    shortTitle: 'Cloud',
    description: 'AWS, Azure, GCP fundamentals — EC2, S3, Lambda, Docker, Kubernetes, CI/CD pipelines.',
    icon: 'Cloud',
    category: 'Security & Infrastructure',
    difficulty: 'Intermediate',
    type: 'mixed',
    color: 'from-teal-500 to-emerald-500',
    topics: [
      {
        id: 'cloud-aws', title: 'AWS Fundamentals', description: 'EC2, S3, IAM, Lambda basics', level: 'Easy',
        videos: [], notes: [], pyqs: [],
      },
      {
        id: 'cloud-docker', title: 'Docker & Kubernetes', description: 'Containerization and orchestration', level: 'Medium',
        videos: [], notes: [], pyqs: [],
      },
    ],
  },
  {
    id: 'compiler',
    title: 'Compiler Design',
    shortTitle: 'CD',
    description: 'Lexical analysis, parsing, syntax trees, semantic analysis, code generation & optimization.',
    icon: 'FileCode',
    category: 'Core CS',
    difficulty: 'Advanced',
    type: 'theory',
    color: 'from-indigo-500 to-purple-500',
    topics: [
      {
        id: 'cd-lex', title: 'Lexical Analysis', description: 'Tokenization, regular expressions, DFA', level: 'Medium',
        videos: [], notes: [], pyqs: [],
      },
      {
        id: 'cd-parse', title: 'Parsing', description: 'Top-down, bottom-up, LL, LR parsers', level: 'Hard',
        videos: [], notes: [], pyqs: [],
      },
    ],
  },
  {
    id: 'blockchain',
    title: 'Blockchain & Web3',
    shortTitle: 'Blockchain',
    description: 'Distributed ledgers, smart contracts, Solidity, Ethereum, DApps, consensus mechanisms.',
    icon: 'Link',
    category: 'Web & Mobile',
    difficulty: 'Advanced',
    type: 'coding',
    color: 'from-violet-500 to-fuchsia-500',
    topics: [
      {
        id: 'bc-basics', title: 'Blockchain Fundamentals', description: 'Hashing, blocks, consensus', level: 'Medium',
        videos: [], notes: [], pyqs: [],
      },
    ],
  },
  {
    id: 'devops',
    title: 'DevOps & CI/CD',
    shortTitle: 'DevOps',
    description: 'Git, GitHub Actions, Jenkins, Docker, Terraform — automate build, test and deploy pipelines.',
    icon: 'GitBranch',
    category: 'Security & Infrastructure',
    difficulty: 'Intermediate',
    type: 'mixed',
    color: 'from-cyan-500 to-blue-500',
    topics: [
      {
        id: 'devops-git', title: 'Git & Version Control', description: 'Branching, merging, rebasing, PRs', level: 'Easy',
        videos: [], notes: [], pyqs: [],
      },
      {
        id: 'devops-cicd', title: 'CI/CD Pipelines', description: 'GitHub Actions, Jenkins, automated deploy', level: 'Medium',
        videos: [], notes: [], pyqs: [],
      },
    ],
  },
  {
    id: 'toc',
    title: 'Theory of Computation',
    shortTitle: 'TOC',
    description: 'Automata theory, regular & context-free languages, Turing machines, decidability.',
    icon: 'Binary',
    category: 'Core CS',
    difficulty: 'Advanced',
    type: 'theory',
    color: 'from-yellow-500 to-amber-500',
    topics: [
      {
        id: 'toc-auto', title: 'Finite Automata', description: 'DFA, NFA, regular expressions', level: 'Medium',
        videos: [], notes: [], pyqs: [],
      },
      {
        id: 'toc-cfg', title: 'Context-Free Grammars', description: 'PDA, CFG, CFL pumping lemma', level: 'Hard',
        videos: [], notes: [], pyqs: [],
      },
    ],
  },
  {
    id: 'datascience',
    title: 'Data Science & Analytics',
    shortTitle: 'Data Sci',
    description: 'Python, Pandas, NumPy, data visualization, EDA, statistics, and business analytics.',
    icon: 'BarChart3',
    category: 'AI & Data',
    difficulty: 'Intermediate',
    type: 'coding',
    color: 'from-lime-500 to-green-500',
    topics: [
      {
        id: 'ds-python', title: 'Python for Data Science', description: 'NumPy, Pandas, Matplotlib', level: 'Easy',
        videos: [], notes: [], pyqs: [],
      },
    ],
  },
  {
    id: 'se',
    title: 'Software Engineering',
    shortTitle: 'SE',
    description: 'SDLC models, Agile, Scrum, testing methodologies, UML diagrams, and project management.',
    icon: 'Settings',
    category: 'Core CS',
    difficulty: 'Beginner',
    type: 'theory',
    color: 'from-stone-500 to-neutral-600',
    topics: [
      {
        id: 'se-sdlc', title: 'SDLC Models', description: 'Waterfall, Agile, Spiral, V-Model', level: 'Easy',
        videos: [], notes: [], pyqs: [],
      },
      {
        id: 'se-testing', title: 'Software Testing', description: 'Unit, integration, system, acceptance testing', level: 'Medium',
        videos: [], notes: [], pyqs: [],
      },
    ],
  },
];

export const CATEGORIES: Category[] = ['Core CS', 'Programming', 'Web & Mobile', 'AI & Data', 'Security & Infrastructure'];
export const DIFFICULTIES: Difficulty[] = ['Beginner', 'Intermediate', 'Advanced'];
export const TOPIC_LEVELS: TopicLevel[] = ['Easy', 'Medium', 'Hard'];

export function getCourseById(id: string): Course | undefined {
  return COURSES.find(c => c.id === id);
}
