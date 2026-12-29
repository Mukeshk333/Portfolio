// DATA-BOX — all portfolio content lives here.
// Edit experience, leadership, projects and certifications — the UI renders itself.
// (Use \u0026 for & if you ever write it inside a string.)

export function slugify(s){
  return s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"");
}

export const DATA = {
    experience: [
      {
        role: "Cyber Security Intern",
        org: "Redynox Cybersecurity Solutions",
        when: "JUL 2025",
        tagline: "VAPT-style assessment workflow — recon, findings, remediation",
        icon: "shield",
        tags: ["Network Reconnaissance", "Vulnerability Assessment", "Nmap", "Security Reporting"],
        overview: "A hands-on cybersecurity internship built around the workflow of a professional VAPT engagement: authorized reconnaissance of network infrastructure, vulnerability assessment, and evidence-based reporting — from first scan to final remediation advice.",
        work: [
          "Performed authorized network reconnaissance to map hosts, open services and the overall attack surface using Nmap and ethical hacking techniques.",
          "Ran vulnerability assessments against target systems and correlated scan results with known weaknesses.",
          "Identified security misconfigurations across services and network setups.",
          "Documented each finding with evidence, impact analysis and actionable remediation recommendations."
        ],
        tools: ["Nmap", "Ethical hacking techniques", "Vulnerability assessment", "Evidence-based reporting"],
        learnings: "How real assessments are scoped and executed end-to-end, why authorization and documentation matter as much as the technical findings, and how to write remediation guidance a system owner can actually act on."
      },
      {
        role: "Cybersecurity Trainee",
        org: "Training Trains Software Technologies · Erode",
        when: "JUN 2025",
        tagline: "Ethical hacking foundations — scanning, enumeration, attack vectors",
        icon: "terminal",
        tags: ["Ethical Hacking", "Network Security", "Service Enumeration", "Attack Vectors"],
        overview: "An intensive trainee program covering the foundation layer of offensive security: ethical hacking concepts, network security fundamentals and vulnerability identification, practiced hands-on against training targets.",
        work: [
          "Gained hands-on exposure to ethical hacking fundamentals, network security concepts and vulnerability identification.",
          "Practiced Nmap scanning and service enumeration against training targets.",
          "Studied common attack vectors and how each one exploits a specific weakness in services or configurations.",
          "Reinforced every concept through guided practical exercises across networking and security tooling."
        ],
        tools: ["Nmap", "Service enumeration", "Attack-vector analysis", "Network security fundamentals"],
        learnings: "A disciplined methodology — enumerate before acting, record everything, understand the 'why' behind each vector — and the confidence that comes from hands-on repetition in a guided lab environment."
      }
    ],
    leadership: [
      {
        role: "Treasurer",
        org: "ENCRYPTIX — Association of CSE (Cyber Security), MCET",
        when: "JUN 2025 — JUN 2026",
        dur: "1 yr 1 mo",
        tagline: "Managing funds & budgets for the Cyber Security department association",
        icon: "doc",
        tags: ["Financial Management", "Event Budgeting", "Team Coordination", "Accountability"],
        overview: "Treasurer of ENCRYPTIX, the association of the Department of CSE (Cyber Security) at Dr. MCET. The association runs technical events, workshops and symposiums for the department — my responsibility is to keep its finances healthy, planned and transparent.",
        work: [
          "Maintain the association's accounts — tracking income, expenses and balances across all events.",
          "Prepare event budgets together with organizing teams and keep spending within approved limits.",
          "Handle collections, sponsorship follow-ups and reimbursements for workshops and technical sessions.",
          "Present periodic financial summaries to faculty coordinators and association members."
        ],
        tools: ["Budgeting", "Expense tracking", "Financial reporting", "Negotiation"],
        learnings: "A brilliant security workshop still needs a budget. Running the books taught me planning, accountability, and how transparent record-keeping builds trust in a team — the same discipline I bring to incident documentation."
      },
      {
        role: "Class Representative",
        org: "Dr. Mahalingam College of Engineering and Technology",
        when: "SEP 2023 — MAY 2025",
        dur: "1 yr 9 mos",
        tagline: "The dependable bridge between classmates and faculty",
        icon: "globe",
        tags: ["Leadership", "Communication", "Coordination", "Responsibility"],
        overview: "Represented my class from the very first semester of college. Starting fresh on campus, the role pushed me to take responsibility early — and to become the reliable link between my classmates and the faculty.",
        work: [
          "Relayed announcements, schedules and requirements between faculty and classmates — and carried student concerns back to faculty.",
          "Coordinated class logistics: timetable changes, exam deadlines and event participation.",
          "Organized class-level activities and made sure everyone stayed in the loop.",
          "Collected and communicated constructive feedback to improve the teaching–learning experience."
        ],
        tools: ["Public speaking", "Conflict resolution", "Planning", "Empathy"],
        learnings: "Leadership in its purest form: listening carefully, communicating clearly and following through. Being the go-to person for two years built the calm, clear communication I now aim for in every security report."
      }
    ],
    projects: [
      {
        title: "SANKALX INTEL 2.0",
        wip: true,
        tagline: "Static file analyser with evidence-backed verdicts — PRD complete, engine build starting",
        icon: "shield",
        tags: ["Static Analysis", "YARA", "VirusTotal API", "Threat Verdicts", "Local-First", "CLI Engine", "PRD"],
        overview: "A static file-analysis tool built on one principle: the report is the product. Every finding carries its evidence plus a plain-language 'what this means', written for students and learners. Local-first by design — all analysis runs on the user's machine, with an online release planned later. The project is in the model-creation stage: the PRD is fully drafted and engine decisions are locked; Phase 2 (architecture & build) begins next.",
        decisions: [
          "Five verdict levels, from 'Insufficient evidence' to 'Known malicious' — and strings alone can never reach 'Known malicious'.",
          "'Not found' and 'checked and clean' are shown as two different states — absence of evidence is never confused with proof of safety.",
          "Privacy by default: only hashes and indicators go to VirusTotal and other lookups; file contents are never uploaded unless the user opts in for that scan.",
          "No unmeasured claims: accuracy stays unclaimed until a Phase 3 evaluation measures it against targets (at least 90% of known malware rated Suspicious or above, at most 5% false positives on benign files).",
          "Architecture rule: the analysis engine is a library with a command-line interface; the web app is a thin layer on top, so the engine can be tested without any UI."
        ],
        keep: [
          "Pipeline stage isolation, hashing, the YARA wrapper, and the API clients."
        ],
        redesign: [
          "String &amp; indicator extraction — reading each file format properly; this fixes the false positives found on a resume and on notepad.exe.",
          "Scoring — weights move into a versioned config file instead of hard-coded constants."
        ],
        status: "PRD complete: 17 sections with requirement IDs and priorities. Version-1 assessment done (keep / redesign decisions recorded). Next milestone: the architecture document — modules, data flow, build order — then implementation.",
        next: [
          "Decide the file types for the first demo: PE-only, or PDF and Office documents too.",
          "Set up a safe offline virtual machine for real malware samples from MalwareBazaar, needed for the evaluation.",
          "Fix the deadline for the first demonstrable version and start Phase 2."
        ],
        learnings: "Writing the PRD before code changed how I build: requirement IDs and priorities make every feature trackable; privacy and verdict thresholds decided up front prevent dangerous defaults; and refusing to claim accuracy before measurement is the discipline that separates engineering from hype."
      },
      {
        title: "CTF Challenges",
        tagline: "Full CTF event build: blue-team DFIR, network forensics, stego, crypto, web & the scoring platform",
        icon: "terminal",
        tags: ["CTF Authoring", "DFIR", "Network Forensics", "Steganography", "Cryptography", "Web", "Event Platform", "Wireshark", "Log Analysis"],
        overview: "For a college CTF event I authored a complete challenge set — 11 challenges across four categories — and helped stand up the event's CTF interface for challenge listing, flag submission and scoring. Every challenge ships with its artefacts (pcaps, logs, images, archives) and an answer key, all published as public repos.",
        challenges: [
          { name: "SOC Log Investigation Challenge", kind: "Blue Team · DFIR",
            desc: "Seven correlated log sources — DNS, EDR, file access, firewall, Linux auth, proxy and Windows — with guided questions; players reconstruct the incident end-to-end.",
            url: "https://github.com/Mukeshk333/SOC-Log-Investigation-Challenge" },
          { name: "Log Investigation", kind: "Blue Team · DFIR",
            desc: "Three log sets plus a correlation file; tests pivoting between logs to link separate events into one attack story.",
            url: "https://github.com/Mukeshk333/Log_Investigation" },
          { name: "Packet Filtering", kind: "Network Forensics",
            desc: "Two PCAP captures (PCAP-1, PCAP-2) with an answer key; players isolate the malicious traffic using display filters and protocol analysis.",
            url: "https://github.com/Mukeshk333/Packet-Filtering" },
          { name: "Zip-Lock", kind: "File Forensics",
            desc: "Archive-based puzzle — cracking techniques and careful extraction to reach the hidden flag.",
            url: "https://github.com/Mukeshk333/Zip-Lock" },
          { name: "Flag of Country", kind: "Steganography",
            desc: "An image (EARTH.png) and a text artefact (E.txt) working together to hide the flag — image and text stego combined.",
            url: "https://github.com/Mukeshk333/Flag_of_Country" },
          { name: "Obscure Message", kind: "Steganography · Encoding",
            desc: "A message hidden in plain sight behind layered encoding — peel the layers to recover it.",
            url: "https://github.com/Mukeshk333/Obscure-Message" },
          { name: "Secret Unlocked", kind: "Cryptography",
            desc: "Cipher-based challenge — identify the scheme from its fingerprints and decrypt the secret.",
            url: "https://github.com/Mukeshk333/secret-unlocked" },
          { name: "Easy-W1", kind: "Web",
            desc: "Beginner-friendly web challenge (Easy_W series) — inspect the app, find the flaw, grab the flag.",
            url: "https://github.com/Mukeshk333/Easy-W1" },
          { name: "BitsNBytes", kind: "Web · Misc",
            desc: "React-based challenge app built for the event.",
            url: "https://github.com/Mukeshk333/BitsNBytes" },
          { name: "CTF Interface", kind: "Event Platform",
            desc: "The event's CTF interface — challenge listing, flag submission and scoring, built on Lovable.",
            url: "https://github.com/Mukeshk333/CTF-Interface" },
          { name: "CTF Interface (v1)", kind: "Event Platform",
            desc: "First iteration of the interface used during the event build.",
            url: "https://github.com/Mukeshk333/CTF_interface" }
        ],
        status: "Deployed for the college CTF event. All challenge repos are public on GitHub — each contains the artefacts and answer key.",
        learnings: "Writing challenges teaches defence backwards: to build a believable SOC log story I first had to think like the attacker generating it; to design a stego puzzle I had to know exactly which tools players would run. Difficulty curves, unambiguous flag formats and clear question trails turned out to matter as much as the puzzles themselves."
      },
      {
        title: "Image Encryption using Matrix Scrambling",
        tagline: "Key-based image protection with lossless reconstruction",
        icon: "lock",
        tags: ["Cryptography", "Matrix Operations", "Modular Padding", "Key-based Security", "Lossless"],
        overview: "A key-based image encryption and decryption system that protects images by scrambling their underlying matrix representation. Only holders of the correct key can reverse the process — and the reconstruction is fully lossless: the decrypted image is identical to the original, pixel for pixel.",
        problem: "Images are not ordinary files. Their strong spatial patterns stay visible even after naive byte-level encryption, and any scheme that alters pixel values even slightly ruins the picture permanently. The challenge was to build a pipeline that (a) genuinely destroys recognizable structure, (b) keeps every value inside valid pixel bounds, and (c) guarantees perfect reconstruction after decryption.",
        approach: [
          "Matrix preprocessing — the image is decomposed into its pixel matrix and split into fixed 1024-element blocks, with modular padding applied so every block has a uniform, predictable structure.",
          "Key-driven scrambling — each block is transformed using operations derived from the secret key: permutations and matrix reshaping that destroy the spatial correlations pixels normally share.",
          "Modular arithmetic safety net — all intermediate values are reduced modulo the pixel range, so encrypted data always stays within valid bounds and nothing overflows.",
          "Lossless decryption — the same key replays every transformation in reverse, reconstructing the original image exactly with zero distortion."
        ],
        outcome: "The system round-trips cleanly: decrypting an encrypted image reproduces the original exactly. Because padding and transformations are uniform across blocks, encryption behaviour stays consistent regardless of image size — and the scrambled output reveals no recognizable structure of the source.",
        learnings: "Designing this taught me how classical ideas — permutation, modular arithmetic, key-driven transformations — still power practical confidentiality; why block structure must be handled carefully so patterns don't leak; and how to validate a security pipeline by asserting exact equality between input and reconstructed output.",
        github: "https://github.com/mukesh333"
      }
      /* ADD MORE PROJECTS HERE — each box on the main page shows title +
      tagline; clicking it opens the full write-up built from the fields
      above (overview, problem, approach[], outcome, learnings, github).
      Example skeleton:
      { title:"Home SOC Lab", tagline:"...", icon:"terminal",
        tags:[], overview:"", problem:"", approach:[], outcome:"",
        learnings:"", github:"" }
      */
    ],
    certifications: [
      /* state: "earned" → green badge | "progress" → amber badge.
         Add new certs here as you earn them. */
      { name: "Official ISC2 CC Online Self-Paced Training",
        issuer: "ISC2 · International Information System Security Certification Consortium",
        state: "earned" },
      { name: "Cybersecurity and Cloud Fundamentals 1.0",
        issuer: "Fortinet Training Institute",
        state: "earned" },
      { name: "AWS Security Fundamentals (Second Edition)",
        issuer: "AWS Training &amp; Certification",
        state: "earned" },
      { name: "Ethical Hacking — NPTEL (12-week course)",
        issuer: "NPTEL · IIT Kharagpur · Consolidated score 58%",
        state: "earned" },
      { name: "Programming In Java — NPTEL (12-week course)",
        issuer: "NPTEL · IIT Kharagpur · ELITE · Consolidated score 73%",
        state: "earned" },
      { name: "Certified Ethical Hacker (CEH) — complete course · 19h 19m",
        issuer: "LinkedIn Learning",
        state: "earned" },
      { name: "Linguaskill Business — English · CEFR Level B1 (avg 144)",
        issuer: "Cambridge English",
        state: "earned" }
    ]
  };

// slugs (same as the vanilla renderer)
DATA.experience.forEach(function(e){ e._slug = slugify(e.role + "-" + e.org); });
DATA.leadership.forEach(function(e){ e._slug = slugify(e.role + "-" + e.org); });
DATA.projects.forEach(function(p){ p._slug = slugify(p.title); });

export const ICONS = {
    lock: '<path d="M6 10V8a6 6 0 0112 0v2"/><rect x="4" y="10" width="16" height="10" rx="2"/>',
    terminal: '<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M7 9h4M7 13h7"/>',
    shield: '<path d="M12 3l8 3v6c0 4.5-3.2 7.9-8 9-4.8-1.1-8-4.5-8-9V6l8-3z"/><path d="M9 12l2 2 4-4"/>',
    doc: '<path d="M4 19V5a1 1 0 011-1h9l6 6v9a1 1 0 01-1 1H5a1 1 0 01-1-1z"/><path d="M8 12h8M8 16h5"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>'
  };

