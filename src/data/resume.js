// Concise, high-level portfolio copy (no expected graduation date anywhere).

export const profile = {
  name: "Jason Hsu",
  eyebrow: "Computer Engineering Student",
  intro:
    "I am a 5th-year computer engineering student at UBC. I have 1 year of software engineering internship and robotics design team experience.",
  aboutShort:
    "I am from Taiwan. Away from code, you’ll find me building Lego and Gundam, playing basketball, baseball, or table tennis, snowboarding, or out on my motorcycle!",
  email: "jasonhsubusiness@gmail.com",
  github: "https://github.com/jasonhsu93",
  linkedin: "https://www.linkedin.com/in/jasonhsu-/",
  youtube: "https://youtube.com/peezs",
  location: "Vancouver, BC",
};

export const ubcEducation = {
  mark: "UBC",
  badge: "B.A.Sc · Co-op",
  school: "University of British Columbia",
  detail: "Computer Engineering · Vancouver, BC",
  honours: "Dean’s Honour List · Go Global International Learning Award",
};

export const experiences = [
  {
    id: "korotu",
    company: "Korotu Technology",
    role: "Software Engineer Intern",
    dates: "May 2025 – Apr 2026",
    href: "https://www.korotu.com/carboncruise",
    linkLabel: "CarbonCruise",
    demoId: "lidar",
    demoLabel: "Try LiDAR sim",
    summary:
      "I designed an algorithm capable of taking a snapshot of a tree and extracting its diameter within 100ms. I also maintained and shipped updates to a backend server that provides services to over 3 countries.",
  },
  {
    id: "agrobot",
    company: "UBC AgroBot",
    role: "Reinforcement Learning Developer",
    dates: "Jan 2025 – Mar 2026",
    href: "https://ubcagrobot.com",
    linkLabel: "UBC AgroBot",
    summary:
      "I built a reinforcement learning training and simulation workflow that allowed a robot to learn how to navigate a farm field autonomously.",
  },
];

export const projects = [
  {
    id: "basketbot",
    name: "BasketBot",
    badge: "ProduHacks Winner",
    isWinner: true,
    href: "https://github.com/04christopher/basketbot",
    linkLabel: "GitHub",
    demoId: "basketbot",
    demoLabel: "Play court",
    summary:
      "Automated basketball scorekeeper capable of detecting shots and updating a scoreboard in real-time.",
    tags: ["Python", "OpenCV", "TensorFlow", "VOSK"],
  },
  {
    id: "roboracer",
    name: "RoboRacer",
    badge: "Class Race Winner",
    isWinner: true,
    href: "https://github.com/abhiverma13/RoboRacer",
    linkLabel: "GitHub",
    demoId: "roboracer",
    demoLabel: "Run sim",
    summary:
      "Autonomous race car capable of detecting and dodging obstacles and parking by itself.",
    tags: ["C++", "ROS2", "YOLOv11s", "PyTorch"],
  },
  {
    id: "antiyapai",
    name: "AntiYapAI",
    badge: "Full-Stack + LLM",
    href: "https://github.com/jasonhsu93/AntiYapAI",
    linkLabel: "GitHub",
    summary:
      "A web chat application with a built-in LLM capable of summarizing conversations.",
    tags: ["Node.js", "WebSockets", "MongoDB", "Llama 3.2"],
  },
  {
    id: "memospace",
    name: "MemoSpace",
    badge: "iOS Spatial AR",
    href: "https://github.com/stovetopman/nw2026",
    linkLabel: "GitHub",
    summary:
      "iOS AR app that maps real rooms into 3D points, allowing you to relive the scenery.",
    tags: ["Swift", "ARKit", "RealityKit"],
  },
];

export const skillGroups = [
  {
    title: "Languages",
    items: [
      "Python",
      "Swift",
      "C/C++",
      "Dart",
      "Kotlin",
      "Java",
      "TypeScript",
      "SQL",
      "SystemVerilog",
    ],
  },
  {
    title: "Frameworks & ML",
    items: [
      "React",
      "Node.js",
      "Flutter",
      "OpenCV",
      "PyTorch",
      "TensorFlow",
      "YOLO",
      "ROS",
      "ARKit",
      "RealityKit",
    ],
  },
  {
    title: "Tools & Cloud",
    items: [
      "Git",
      "Linux",
      "Xcode",
      "AWS",
      "Firebase",
      "MongoDB",
      "RevenueCat",
      "StoreKit",
    ],
  },
];

export const creatorInfo = {
  name: "Peezs",
  href: "https://youtube.com/peezs",
  summary:
    "In highschool, I shared PC builds and hardware reviews on YouTube.",
  stats: [
    { value: "2.3M+", label: "views" },
    { value: "5K+", label: "subscribers" },
    { value: "67K+", label: "watch hours" },
  ],
};
