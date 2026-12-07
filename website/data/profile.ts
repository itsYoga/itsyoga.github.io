// Everything the About page says about me, kept apart from how it is laid out.
// Edit here; app/about/about-client.tsx only renders it.

export interface Education {
  school: string;
  degree: string;
  location: string;
  period: string;
  logo?: string;
  photo?: { src: string; alt: string; caption?: string };
  /** Courses worth naming, grouped as the resume groups them. */
  coursework?: { title: string; courses: string[] }[];
}

export interface Experience {
  company: string;
  role: string;
  department?: string;
  location: string;
  period: string;
  highlights: string[];
  photos?: { src: string; alt: string; caption?: string }[];
}

export interface Language {
  name: string;
  level: string;
  note?: string;
}

export interface Award {
  title: string;
  date: string;
  detail: string;
  /** The project the award was for. */
  href: string;
  photos: { src: string; alt: string }[];
}

export interface Certificate {
  title: string;
  detail: string;
  date: string;
  /** Cropped to leave out personal data (date of birth, registration numbers, others' names). */
  image?: string;
  /** Shown large in place of a picture, for a result with no certificate to show. */
  figure?: string;
}

export interface OpenSourceContribution {
  title: string;
  /** The pull request, or the issue when no pull request is open yet. */
  href: string;
  /** The issue the pull request fixes, if there is one. */
  issue?: string;
  status: "merged" | "in review" | "reported";
  date: string;
  detail: string;
}

export interface OpenSourceProject {
  /** owner/name on GitHub. */
  repo: string;
  /** The project's logo, in public/images/opensource/. */
  icon: string;
  /** Merged first, then those in review, then issues without a pull request yet. */
  contributions: OpenSourceContribution[];
}

export interface LifePhoto {
  src: string;
  alt: string;
  /** Spans two columns and two rows in the grid. */
  wide?: boolean;
}

export const education: Education[] = [
  {
    school: "National Taiwan Ocean University",
    degree: "B.S. in Computer Science and Engineering",
    location: "Keelung, Taiwan",
    period: "2022 – 2026",
    logo: "/images/schools/ntou.png",
    photo: {
      src: "/images/schools/ntou-graduation.jpg",
      alt: "YuJia Liang in National Taiwan Ocean University graduation gown, Class of 2026",
      caption: "Class of 2026",
    },
    coursework: [
      {
        title: "Graduate-level coursework (9 courses, 27 credits)",
        courses: [
          "Machine Learning", "Generative AI", "Natural Language Processing", "Data Mining",
          "Information Retrieval", "Advanced Database Systems", "Formal Methods", "Smart IoT Platform",
        ],
      },
      {
        title: "Core courses",
        courses: [
          "Data Structures & Algorithms", "Graph Theory Algorithms", "Operating Systems",
          "Computer Organization", "Computer Networks", "Linear Algebra", "Probability Theory",
        ],
      },
    ],
  },
  {
    school: "Cotter High School",
    degree: "High School Diploma",
    location: "Winona, MN, USA",
    period: "2019 – 2021",
    logo: "/images/schools/cotter.png",
  },
];

export const experience: Experience[] = [
  {
    company: "National Taiwan Ocean University",
    role: "Teaching Assistant — Introduction to iOS Application Development",
    department: "Department of Computer Science and Engineering",
    location: "Keelung, Taiwan",
    period: "Sep. 2026 – Jan. 2027",
    highlights: [],
  },
  {
    company: "ITRI (Industrial Technology Research Institute)",
    role: "AI Image Recognition Intern (research)",
    department: "Electronic and Optoelectronic System Research Laboratories",
    location: "Hsinchu, Taiwan",
    period: "Jul. 2025 – Aug. 2025",
    highlights: [
      "Trained YOLOPX, a multi-task panoptic driving perception network doing object detection, drivable-area segmentation and lane segmentation in a single forward pass — reaching 0.972 mIoU (drivable area), 0.793 mIoU (lane) and 0.838 mAP@0.5 over 4 classes after 200 epochs on ITRI's in-house driving dataset",
      "Extended the open-source YOLOPX codebase by ~1,900 lines (6 files rewritten, 5 added) for ITRI's data format, building a YOLO-segmentation loader and a Mosaic/MixUp/Albumentations augmentation pipeline to replace one that handled BDD100K only",
      "Owned the edge deployment path: network pruning, ONNX export, a tool resolving dynamic convolution-bias subgraphs that blocked TensorRT conversion, a TensorRT/PyCUDA engine for NVIDIA Jetson Nano (~15 FPS inference, ~11 FPS end to end), and image + detection streaming to a desktop PC over ZMQ/ROS",
      "Delivered a command-line batch-inference tool for ARTC (Automotive Research & Testing Center) running the trained model across image and video datasets including a new rainy-weather set; presented the YOLOP, YOLOPv2, YOLOPX and A-YOLOM papers at weekly research reviews",
    ],
    photos: [
      {
        src: "/images/experience/itri-yolopx.jpg",
        alt: "YOLOPX panoptic driving perception: drivable area, lane lines, and vehicle detection",
        caption: "YOLOPX panoptic perception",
      },
      {
        src: "/images/experience/itri-artc-rain.jpg",
        alt: "Batch inference on ARTC rainy-weather street dataset",
        caption: "ARTC rainy-weather inference",
      },
      {
        src: "/images/experience/itri-ros.jpg",
        alt: "Live Jetson Nano TensorRT detections streamed to desktop PC over ROS",
        caption: "Jetson Nano TensorRT → ROS",
      },
      {
        src: "/images/experience/itri-internship.jpg",
        alt: "ITRI summer internship cohort",
        caption: "ITRI summer internship",
      },
    ],
  },
];

// Contributions to other people's projects, one entry per project.
export const openSource: OpenSourceProject[] = [
  {
    repo: "huggingface/transformers",
    icon: "/images/opensource/huggingface.png",
    contributions: [
      {
        title: "[docs] Fix six broken code examples in MIGRATION_GUIDE_V5.md",
        href: "https://github.com/huggingface/transformers/pull/51807",
        issue: "https://github.com/huggingface/transformers/issues/51784",
        status: "merged",
        date: "Dec. 2026",
        detail:
          "Ran every code example in the v5 migration guide against the library and fixed the six that failed: renamed WeightConverter fields, a Llama tokenizer that called methods that don't exist, BPE merges missing the tokens they need, and image-processor backends registered through an API that was never added.",
      },
      {
        title: "TokenClassificationPipeline drops is_split_into_words and delimiter set at init",
        href: "https://github.com/huggingface/transformers/issues/51800",
        status: "reported",
        date: "Dec. 2026",
        detail:
          "Options passed when building the pipeline, such as delimiter=\"\" for CJK text, are silently reset to their defaults on every call. Reported with a reproduction and a proposed fix.",
      },
    ],
  },
  {
    repo: "kubernetes/kubernetes",
    icon: "/images/opensource/kubernetes.png",
    contributions: [
      {
        title: "client-go/rest: deep-copy ExecProvider in CopyConfig",
        href: "https://github.com/kubernetes/kubernetes/pull/144719",
        issue: "https://github.com/kubernetes/kubernetes/issues/144718",
        status: "in review",
        date: "Dec. 2026",
        detail:
          "CopyConfig shallow-copied ExecProvider and then wrote into the caller's copy, so printing a rest.Config overwrote its exec-plugin config and concurrent copies raced. The fix deep-copies it, with a test that fails on master under -race.",
      },
      {
        title: "kubectl/diff: synchronize tracker.MarkVisited for concurrent diffing",
        href: "https://github.com/kubernetes/kubernetes/pull/144721",
        issue: "https://github.com/kubernetes/kubernetes/issues/144720",
        status: "in review",
        date: "Dec. 2026",
        detail:
          "kubectl diff with --prune and --concurrency above 1 marked visited objects from several goroutines into unguarded maps, crashing with a concurrent map write. The fix adds a mutex, with regression tests that drive the concurrent visitor.",
      },
    ],
  },
  {
    repo: "apple/container",
    icon: "/images/opensource/apple.jpg",
    contributions: [
      {
        title: "Fix address family check and line deduplication in PacketFilter",
        href: "https://github.com/apple/container/pull/2608",
        issue: "https://github.com/apple/container/issues/2607",
        status: "in review",
        date: "Dec. 2026",
        detail:
          "A type(of:) guard that is always true let IPv4-to-IPv6 redirect rules into pf.conf, and a substring check skipped the rule for foo.test once foo.test.bar existed. The fix compares address families and deduplicates by exact line, with tests for both.",
      },
    ],
  },
];

export const languages: Language[] = [
  { name: "Mandarin", level: "Native" },
  { name: "English", level: "Fluent", note: "TOEFL 110 · TOEIC 920" },
  { name: "Japanese", level: "Intermediate", note: "JLPT N3" },
];

export const awards: Award[] = [
  {
    title: "Apple WWDC26 Swift Student Challenge — Winner",
    date: "2026",
    detail:
      "One of 350 winners worldwide, for RiffNode. Covered by CNA, UDN, Liberty Times, ETtoday and TechNews.",
    href: "/portfolio/riffnode",
    photos: [
      { src: "/images/awards/wwdc26-apple-park.jpg", alt: "The Swift Student Challenge winners' wall at Apple Park" },
      { src: "/images/awards/wwdc26-keynote.jpg", alt: "WWDC26 keynote: the winners' wall with Yu-Jia, Taiwan highlighted" },
      { src: "/images/awards/ssc-certificate.jpg", alt: "Swift Student Challenge 2026 winner certificate" },
    ],
  },
  {
    title: "NTOU CSE Capstone Competition — Silver, Software Development Special Award · Honorable Mention",
    date: "Dec. 2025",
    detail:
      "Two awards among 42 teams for the Volleyball Match Analysis System, a three-person capstone — Silver (second place) in the Software Development Special Award and Honorable Mention.",
    href: "/portfolio/volleyball",
    photos: [
      { src: "/images/awards/capstone-silver.jpg", alt: "Certificate: Silver, Software Development Special Award, 2025 capstone competition" },
      { src: "/images/awards/capstone-honorable.jpg", alt: "Certificate: Honorable Mention, 2025 capstone competition" },
    ],
  },
];

export const lifePhotos: LifePhoto[] = [
  { src: "/images/life/volleyball-spike.jpg", alt: "Spiking for the department volleyball team", wide: true },
  { src: "/images/life/volleyball-serve.jpg", alt: "Serving at a department team match" },
  { src: "/images/life/volleyball-block.jpg", alt: "Blocking at the net" },
  { src: "/images/life/diving.jpg", alt: "Scuba diving" },
  { src: "/images/life/photo-club.jpg", alt: "On a photography club shoot by the sea" },
];

export const certificates: Certificate[] = [
  {
    title: "CPE — Collegiate Programming Examination",
    detail: "5 of 7 problems solved",
    date: "Dec. 2022",
    figure: "5 / 7",
  },
  {
    title: "TOEIC Listening & Reading — 920",
    detail: "Listening 495 · Reading 425",
    date: "May 2026",
    image: "/images/certificates/toeic-920.jpg",
  },
  {
    title: "PADI Open Water Diver",
    detail: "Certified scuba diver",
    date: "Jun. 2023",
    image: "/images/certificates/padi-open-water.jpg",
  },
  {
    title: "Volunteer — Chengdu Research Base of Giant Panda Breeding",
    detail: "16-hour giant panda conservation practicum",
    date: "Aug. 2024",
    image: "/images/certificates/panda-volunteer.jpg",
  },
  {
    title: "10 km Kayak to Keelung Islet",
    detail: "NTOU graduates' kayak challenge, completed",
    date: "May 2026",
    image: "/images/certificates/kayak-keelung-islet.jpg",
  },
];
