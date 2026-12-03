export const site = {
  name: "Aryan Gupta",
  headline: "Computer Science and Mathematics @ Carnegie Mellon University",
  status: "Open to software engineering internships",
  location: "Pittsburgh, PA",
  summary:
    "I love building things that solve problems I have and converting ideas into real projects!",
  aboutTitle: "Education, interests, and stuff I'm passionate about",
  interestsBlurb:
    "Hi! My interests are in building systems and projects that either solve problems I have or deepen my understanding of certain things I don't know much about. I think there's nothing not worth learning about, and I love exploring things I've never learned about before! I am most passionate about going deep in the technical side of projects and really understanding the underlying implementations.",
  education: {
    school: "Carnegie Mellon University",
    degree: "B.S. in Computer Science and Mathematical Sciences",
    dates: "2025 - 2028 (Expected)",
    gpa: 3.9,
    location: "Pittsburgh, PA",
    prior: {
      school: "Princeton University",
      detail: "Dual enrollment in mathematics",
      course: "MAT 214 · Numbers, Equations, and Proofs",
    },
    highSchool: {
      school: "South Brunswick High School",
      dates: "2021 — 2025",
      honors: [
        "National Merit Scholarship Winner",
        "Math Excellence Award",
      ],
    },
    coursework: [
      "21-270 Introduction to Mathematical Finance",
      "21-241 Matrices and Linear Transformations",
      "21-128 Mathematical Concepts and Proofs",
      "15-150 Principles of Functional Programming",
      "15-122 Principles of Imperative Computation",
      "15-251 Great Ideas in Theoretical Computer Science",
      "18-213 Introduction to Computer Systems",
      "21-259 Calculus in Three Dimensions",
      "21-260 Differential Equations",
    ],
  },
  email: "aryangup@andrew.cmu.edu",
  phone: "" as string,
  github: "https://github.com/a-gupta123",
  linkedin: "https://www.linkedin.com/in/aryangupta111/",
  seo: {
    title: "Aryan Gupta | Math + CS @ Carnegie Mellon",
    description:
      "Personal portfolio of Aryan Gupta, a Carnegie Mellon University student studying Computer Science and Mathematical Sciences. Software engineering, AI, systems, and quantitative computing.",
    url: "https://a-gupta123.vercel.app/",
  },
} as const;

export const experience = [
  {
    id: "mphasis",
    company: "Mphasis AI",
    role: "Software Engineering Intern",
    location: "New York, NY",
    dates: "May 2026 — August 2026",
    featured: true,
    technologies: ["Python", "Qwen", "Tesseract", "PaddleOCR", "Pandas", "Jupyter"],
    bullets: [
      "Built an end-to-end document-boundary detection pipeline combining Qwen vision-language models with Tesseract and PaddleOCR for large, multi-page PDFs.",
      "Compared Qwen-only, Qwen + Tesseract, and Qwen + PaddleOCR pipelines to balance accuracy, recall, and processing speed.",
      "Designed an OCR flagging path that routes only low-confidence pages to PaddleOCR.",
      "Automated evaluation against labeled ground truth using accuracy, precision, recall, F1, and false-positive/false-negative analysis.",
      "Optimized PDF rendering, OCR extraction, batch processing, and inference across hundreds of pages, with reproducible Jupyter pipelines and Excel reports.",
    ],
  },
  {
    id: "rowan",
    company: "Rowan University",
    role: "Research Intern — Physics and Astronomy",
    location: "Glassboro, NJ",
    dates: "December 2023 — December 2024",
    featured: false,
    technologies: ["Data Analysis", "Electrochemical Materials", "Experimental Research"],
    bullets: [
      "Analyzed electrochemical datasets to quantify variability, evaluate signal stability, and identify trends across repeated trials.",
      "Contributed to research on LaF₃ microsensors, WO₃ electrochromic films, and LiFePO₄ thin-film materials.",
      "Synthesized findings from more than 20 publications and wrote a standard operating procedure for future researchers.",
    ],
  },
] as const;

export const projects = [
  {
    id: "deluge",
    title: "Deluge (2nd Place at SteelHacks, Pittsburgh's Largest Hackathon)",
    dates: "Sep 2026",
    featured: true,
    image: "/projects/deluge.jpg",
    bullets: [
      "Built a flood simulator that loads real USGS terrain and solves the 2-D shallow-water equations on the GPU with WebGPU, live in the browser",
      "Raised the Pittsburgh rivers to the 1936 crest, placed a North Shore levee to measure the land kept dry, and re-planned an evacuation route as streets flooded",
    ],
    href: "https://github.com/rkottomt/deluge-flood-sim",
    demo: "https://deluge-ruby.vercel.app/?preset=pittsburgh",
  },
  {
    id: "grokoptimization",
    title: "Grok run review",
    dates: "Nov 2026 — Dec 2026",
    bullets: [
      "Parses a Grok Bot transcript against a usage CSV, totals tokens inside the run window, and flags repeated lookups, failed fallbacks, and repeated status updates",
      "The page posts each run to a server route that asks OpenAI for a tighter prompt; the API key stays on the server, and the request is clipped and stripped of account identifiers",
      "Saved runs live in a browser database with token totals and steps, so two runs of the same task can be compared side by side",
    ],
    href: "https://github.com/a-gupta123/grokoptimization",
    demo: "https://grokoptimization.vercel.app",
  },
  {
    id: "riseva",
    title: "Riseva (2nd Place in Carnegie Mellon Product Hackathon)",
    dates: "Feb 2026 — Mar 2026",
    bullets: [
      "Built an AI-powered learning platform using Python and React that generated personalized learning experiences and captured student interaction data for analysis",
      "Developed an analytics dashboard that transformed learning data into insights for tracking student mastery and identifying learning gaps",
    ],
    href: "https://github.com/a-gupta123/riseva",
  },
  {
    id: "quantlab",
    title: "QuantLab",
    dates: "Oct 2026",
    bullets: [
      "Built a strategy research app that turns a plain-language rule into a checked backtest on dividend-adjusted SPY prices and compares it with buy-and-hold",
      "Fills signals at the next day's open, compares saved runs on the same dates, and labels a pasted headline with FinBERT without treating that label as a forecast",
    ],
    href: "https://github.com/a-gupta123/quantlab",
    demo: "https://quantlab-ashen.vercel.app",
  },
  {
    id: "findmusic",
    title: "FindMusic",
    dates: "Oct 2026",
    bullets: [
      "Built a music search app that embeds 706 Song Describer captions in ChromaDB and ranks tracks by meaning, even when the query shares no words with the caption",
      "A visitor can add a song while the app is running and search it immediately; each result quotes the stored description and links to Spotify",
    ],
    href: "https://github.com/a-gupta123/MusicFind",
    demo: "https://findmusic-one.vercel.app",
  },
  {
    id: "crossyroad",
    title: "Alien Crossy Road",
    dates: "Sep 2026",
    bullets: [
      "Built a playable 3D Crossy Road-style endless runner in JavaScript and Three.js, reskinned around a green alien on a purple planet with UFO traffic, laser-beam hazards, and glowing liquid rivers",
      "Implemented infinite chunked terrain, collision detection, jump movement, scoring, and a game-over/restart loop, then deployed the game to GitHub Pages",
    ],
    href: "https://github.com/a-gupta123/crossyroad",
    demo: "https://a-gupta123.github.io/crossyroad/",
  },
  {
    id: "allocator",
    title: "Dynamic Memory Allocator (C)",
    dates: "Jun 2026",
    bullets: [
      "Implemented a 64-bit dynamic memory allocator in C with explicit segregated free lists, block splitting, and coalescing to manage heap allocation and deallocation",
      "Developed heap consistency checks and used GDB to identify memory corruption, segmentation faults, and violations of allocator invariants",
    ],
  },
  {
    id: "shell",
    title: "Tiny Shell (C)",
    dates: "Jul 2026",
    bullets: [
      "Implemented a Unix shell in C supporting foreground and background job execution, job control, signal handling, and input/output redirection",
      "Developed process management using fork, execve, waitpid, and POSIX signals to correctly manage concurrent processes and prevent race conditions during job execution",
    ],
  },
  {
    id: "option-pricer",
    title: "Monte Carlo Option Pricer (Python)",
    dates: "Nov 2025 — Dec 2025",
    bullets: [
      "Implemented Monte Carlo simulations to price European call options under geometric Brownian motion, including confidence interval estimation and statistical error analysis",
      "Applied antithetic variates for variance reduction and analyzed simulation convergence against analytical Black-Scholes prices",
    ],
    href: "https://github.com/a-gupta123/monte-carlo-option-pricer",
  },
  {
    id: "proxy",
    title: "Concurrent Web Proxy (C)",
    dates: "Jul 2026",
    bullets: [
      "Implemented a multithreaded HTTP proxy server in C using POSIX threads, socket programming, and synchronization to concurrently process client requests and forward traffic to origin servers",
      "Developed a thread-safe in-memory cache with LRU eviction and reference counting to reduce repeated-request latency while preventing race conditions during concurrent access",
    ],
  },
  {
    id: "backtester",
    title: "Moving Average Crossover Backtester (Python)",
    dates: "Dec 2025 — Jan 2026",
    bullets: [
      "Developed an event-driven Python backtesting engine for quantitative trading strategies on SPY with next-day execution to eliminate look-ahead bias",
      "Evaluated strategy performance across market periods using CAGR, Sharpe ratio, volatility, and maximum drawdown to analyze risk-adjusted returns",
    ],
    href: "https://github.com/a-gupta123/strategy-backtester",
  },
  {
    id: "movie-recommender",
    title: "Movie Recommender",
    dates: "Sep 2026",
    bullets: [
      "Built a Flask web app that turns genre, mood, rating, and year filters into TMDB Discover queries and returns a short list of movie recommendations",
      "Handled empty input, unmatched filters, network failures, and invalid API responses, then deployed a static GitHub Pages demo of the same search UI",
    ],
    href: "https://github.com/a-gupta123/movie-recommender",
    demo: "https://a-gupta123.github.io/movie-recommender/",
  },
  {
    id: "late-to-class",
    title: "Late to Class",
    dates: "Nov 2026",
    bullets: [
      "Built a playable endless runner in Expo and React Native where a CMU student sprints to class across three lanes, dodging the 61A, the 61B, tour groups, and Scotty",
      "The score climbs as the run speeds up, a collision ends it with a reason you missed class, and the best score plus the last five runs stay saved after the app closes",
    ],
    href: "https://github.com/a-gupta123/subwaysurfers",
  },
] as const;

export const skillCategories = [
  {
    title: "Languages",
    skills: ["Python", "C", "C++", "Java", "JavaScript", "SQL", "SML", "Assembly"],
  },
  {
    title: "Systems",
    skills: ["Linux", "Memory Management", "Concurrency", "Networking", "Processes", "Signals", "Debugging"],
  },
  {
    title: "AI & Data",
    skills: ["Qwen", "PaddleOCR", "Tesseract", "Pandas", "NumPy", "Jupyter"],
  },
  {
    title: "Web & Tools",
    skills: ["React", "Three.js", "Tailwind CSS", "Git", "GitHub", "GDB", "VS Code"],
  },
] as const;

export const navItems = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
  { href: "#ask", label: "Ask" },
] as const;
