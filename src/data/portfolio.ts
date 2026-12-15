// All portfolio content lives here. Edit this file to update the website.

export const profile = {
  name: "Siddhi Kshirsagar",
  title: "Cybersecurity Aspirant | SOC Analyst Aspirant | Network Security | VAPT | GRC",
  location: "Nashik, Maharashtra, India",
  email: "siddhikshirsagar315@gmail.com",
  phone: "8767643684",
  phoneHref: "tel:+918767643684",
  linkedin: "https://www.linkedin.com/in/kshirsagar-siddhi-2b5182445/",
  github: "https://github.com/siddhi-3105",
  resume: "/Siddhi_Kshirsagar_Resume.pdf",
  intro:
    "Third-year B.Sc. Cyber and Digital Science student with hands-on exposure to network security, VAPT, Linux administration and defensive security, building towards a SOC Analyst L1 role.",
};

export const careerInterests = [
  "SOC Analyst L1",
  "Security Operations",
  "Blue Team Operations",
  "Network Security",
  "Vulnerability Assessment & Penetration Testing",
  "Security Monitoring",
  "Incident Response",
];

export const aboutParagraphs = [
  "I am a cybersecurity student from Nashik, currently in the third year of a B.Sc. in Cyber and Digital Science at KTHM College (Savitribai Phule Pune University). My interest sits mainly on the defensive side: understanding how networks behave, how attacks show up in traffic and logs, and how to respond.",
  "Over roughly two years I have combined coursework with internships, industrial training and self-driven projects covering network traffic analysis, threat detection, email spoofing detection, IoT security, digital media forensics and honeypot analysis.",
  "My career direction is a SOC Analyst L1 position, with continued growth in security monitoring, incident response, network security and VAPT.",
];

export const summaryParagraphs = [
  "I am a Cybersecurity Aspirant pursuing a B.Sc. in Cyber and Digital Science, with practical exposure to Network Security, Vulnerability Assessment and Penetration Testing (VAPT), Linux System Administration, and Defensive Security.",
  "I have developed cybersecurity projects involving network traffic analysis, threat detection, email spoofing detection, IoT security, digital media forensics, and honeypot analysis.",
  "My technical knowledge includes SOC operations, SIEM fundamentals, security monitoring, log analysis, incident response fundamentals, network reconnaissance, vulnerability identification, and security assessment.",
  "I have practical familiarity with Nmap, Wireshark, Burp Suite, Metasploit, Nessus, Kali Linux, Red Hat Enterprise Linux, and Splunk fundamentals.",
];

export const stats = [
  { value: "~2 yrs", label: "Combined practical experience" },
  { value: "7", label: "Security projects" },
  { value: "2", label: "Cyber security internships" },
  { value: "2027", label: "B.Sc. graduation" },
];

export type Experience = {
  id: string;
  org: string;
  role: string;
  period: string;
  status: string;
  summary: string;
  areas: string[];
  projects?: { title: string; projectId: string }[];
};

export const experiences: Experience[] = [
  {
    id: "codec",
    org: "Codec Technologies",
    role: "Cyber Security Intern",
    period: "1 Nov 2026 – Present",
    status: "Ongoing · expected completion 31 Jan 2027",
    summary:
      "Current internship focused on two hands-on security projects carried out in controlled lab environments.",
    areas: [
      "Vulnerability Assessment and Penetration Testing (VAPT) project",
      "IoT Device Penetration Testing Lab project",
      "Reconnaissance, service identification and vulnerability analysis",
      "Understanding severity, risk and remediation approaches",
    ],
    projects: [
      { title: "Vulnerability Assessment and Penetration Testing (VAPT)", projectId: "vapt" },
      { title: "IoT Device Penetration Testing Lab", projectId: "iot-pentest" },
    ],
  },
  {
    id: "irt",
    org: "IRT Technologies",
    role: "Cyber Security Intern",
    period: "1 Apr 2026 – 30 Sep 2026",
    status: "Completed",
    summary:
      "Practical learning and lab work in network security and Linux system administration.",
    areas: [
      "Network security and network reconnaissance",
      "Host discovery, port scanning and service enumeration",
      "Network traffic and packet analysis using Wireshark",
      "Nmap and Kali Linux security utilities",
      "Linux administration and command-line operations",
      "User and group management, file permissions, SSH, package management and SELinux fundamentals",
      "Networking concepts: TCP/IP, DNS, DHCP and the OSI model",
      "Vulnerability identification and security assessment in controlled environments",
    ],
  },
];

export type Project = {
  id: string;
  title: string;
  subtitle?: string;
  categories: string[];
  badge: string;
  overview: string;
  problem: string;
  objectives: string[];
  contribution: string[];
  implementation: string[];
  tech: string[];
  concepts: string[];
  features: string[];
  status: string;
  note?: string;
  links: { label: string; href: string; kind: "github" | "live" | "paper" }[];
  context?: string;
};

export const projects: Project[] = [
  {
    id: "vapt",
    title: "Vulnerability Assessment and Penetration Testing (VAPT)",
    categories: ["Vulnerability Assessment", "Penetration Testing"],
    badge: "Internship project · In progress",
    context: "Codec Technologies internship",
    overview:
      "A structured security assessment of target systems in a controlled lab environment, following the standard VAPT workflow from reconnaissance through to risk understanding and remediation thinking.",
    problem:
      "Systems often expose unnecessary services, misconfigurations and known weaknesses that go unnoticed until they are assessed methodically. This project practises finding and reasoning about them safely.",
    objectives: [
      "Practise the end-to-end VAPT process in a legal, controlled lab",
      "Identify exposed services and the attack surface they create",
      "Understand how vulnerability severity relates to real security risk",
      "Explore mitigation and remediation approaches for what is found",
    ],
    contribution: [
      "Carry out reconnaissance and target discovery on lab targets",
      "Identify services and analyse them for known vulnerabilities",
      "Look for misconfigurations and exposed attack surfaces",
      "Examine potential attack vectors and document findings",
    ],
    implementation: [
      "Scope and rules: testing is limited to controlled lab environments.",
      "Reconnaissance: discover hosts and map reachable services.",
      "Service identification and vulnerability analysis: match services and versions to known weaknesses.",
      "Assessment of attack vectors: reason about how an issue could be abused and how serious it is.",
      "Reporting and remediation: record findings with severity and suggested mitigations.",
    ],
    tech: ["Controlled lab environment", "Kali Linux", "Network scanning & vulnerability analysis"],
    concepts: [
      "Reconnaissance",
      "Service enumeration",
      "Vulnerability severity & risk",
      "Attack surface",
      "Misconfiguration",
      "Remediation & mitigation",
    ],
    features: [
      "Lab-based, authorised testing only",
      "Findings organised by severity and risk",
      "Remediation-oriented documentation",
    ],
    status:
      "In progress as part of the Codec Technologies internship (expected completion 31 January 2027). Final results will be added when the work is complete.",
    links: [],
  },
  {
    id: "iot-pentest",
    title: "IoT Device Penetration Testing Lab",
    categories: ["IoT Security", "Penetration Testing"],
    badge: "Internship project · In progress",
    context: "Codec Technologies internship",
    overview:
      "A lab-based study of how connected devices can be weak, covering exposed services, authentication, configuration and device communication.",
    problem:
      "IoT devices frequently ship with exposed services, weak authentication and insecure defaults, which makes them an easy entry point into a network.",
    objectives: [
      "Examine common IoT security weaknesses in a lab setting",
      "Identify exposed services and attack surfaces on a device",
      "Review authentication mechanisms and insecure configurations",
      "Understand IoT attack vectors and the matching mitigations",
    ],
    contribution: [
      "Examine device services and the attack surface they expose",
      "Review how the device authenticates users and clients",
      "Check for insecure configurations",
      "Analyse device communication and the security risks it carries",
    ],
    implementation: [
      "Attack-surface discovery: identify what the device exposes on the network.",
      "Authentication review: assess how access is controlled.",
      "Configuration review: look for insecure or default settings.",
      "Communication analysis: study traffic between the device and other systems.",
      "Mitigation: map each weakness to practical hardening steps.",
    ],
    tech: ["Controlled IoT lab", "Kali Linux", "Network traffic analysis"],
    concepts: [
      "IoT attack vectors",
      "Exposed services",
      "Authentication weaknesses",
      "Insecure configuration",
      "Device communication risk",
      "Mitigation techniques",
    ],
    features: [
      "Lab-only testing of connected devices",
      "Attack-surface and authentication review",
      "Mitigation-focused findings",
    ],
    status:
      "In progress as part of the Codec Technologies internship (expected completion 31 January 2027).",
    links: [],
  },
  {
    id: "wifi-sentinel",
    title: "WiFi Sentinel v2.4",
    categories: ["Network Security", "Threat Detection", "Network Monitoring"],
    badge: "Prototype",
    overview:
      "A network monitoring and threat detection application with a real-time local web dashboard.",
    problem:
      "Wireless networks are exposed to attacks such as ARP spoofing, Evil Twin access points, deauthentication floods and port scans, which are hard to notice without monitoring.",
    objectives: [
      "Capture and analyse network traffic",
      "Flag suspicious wireless and network activity",
      "Show results live on a simple dashboard",
    ],
    contribution: [
      "Built the packet capture and analysis logic with Scapy",
      "Implemented monitoring logic for suspicious network activity",
      "Developed the Flask dashboard and SQLite storage",
      "Added real-time updates with Flask-SocketIO",
    ],
    implementation: [
      "Scapy captures packets and inspects network traffic.",
      "Detection indicators cover ARP spoofing, Evil Twin activity, deauthentication activity and port scanning.",
      "SQLite stores application data.",
      "Flask serves a local web interface on localhost; Flask-SocketIO pushes live updates.",
      "Dashboard metrics: Connected Devices, Threats Detected, Packets Analyzed and Uptime.",
    ],
    tech: ["Python", "Flask", "Scapy", "SQLite", "Flask-SocketIO"],
    concepts: ["Packet analysis", "ARP spoofing", "Evil Twin", "Deauthentication attacks", "Port scanning", "Security monitoring"],
    features: [
      "Real-time dashboard",
      "Four detection indicators",
      "Local web interface via localhost",
      "Persistent event storage",
    ],
    status:
      "Working prototype. Detection logic is indicator-based and has not been validated for production-grade accuracy.",
    note: "Project prototype — not a production-grade detection system.",
    links: [{ label: "GitHub profile", href: "https://github.com/siddhi-3105", kind: "github" }],
  },
  {
    id: "email-spoof",
    title: "Email Spoofing Analyzer",
    subtitle: "Real-Time Email Spoofing Detection: A Privacy-First System for Inbox Monitoring and User Alerts",
    categories: ["Email Security", "Phishing Detection", "Defensive Security"],
    badge: "Simulated demonstration",
    overview:
      "A demonstration system that identifies suspicious and spoofed email messages by examining header information and authentication results, with a privacy-first design.",
    problem:
      "Spoofed emails impersonate trusted senders and are a common phishing vector; users rarely inspect headers or authentication results themselves.",
    objectives: [
      "Identify suspicious and spoofed messages from header analysis",
      "Apply SPF, DKIM and DMARC concepts",
      "Design a clear alert workflow for users",
      "Keep the approach privacy-first",
    ],
    contribution: [
      "Examined email header information",
      "Incorporated SPF, DKIM and DMARC authentication concepts",
      "Designed the email analysis and user alert workflows",
      "Prepared and presented a research paper on the work",
    ],
    implementation: [
      "Header examination to compare sender identity signals.",
      "SPF, DKIM and DMARC concepts used to judge authenticity.",
      "Alert workflow notifies the user about suspicious messages.",
      "Demonstrated on 10 sample emails, of which 2 spoofed emails were blocked.",
    ],
    tech: ["Email header analysis", "SPF", "DKIM", "DMARC"],
    concepts: ["Email authentication", "Spoofing & phishing", "Header analysis", "Privacy-first design", "User alerting"],
    features: ["Header-based analysis", "Authentication-driven checks", "User alert workflow", "10-email demo set"],
    status:
      "Simulated demonstration using sample emails. It does not integrate with Gmail and does not monitor a live inbox. The research paper was presented (not published or accepted in a journal).",
    note: "Simulated demo — no Gmail integration or live inbox monitoring.",
    links: [
      { label: "GitHub repository", href: "https://github.com/siddhi-3105/Email-Spoof-Detection", kind: "github" },
    ],
  },
  {
    id: "veristat",
    title: "VeriStat – Media Forensics Scanner",
    categories: ["Digital Media Forensics", "File Analysis"],
    badge: "Heuristic prototype",
    overview:
      "A browser-based media analysis tool that inspects metadata and file characteristics to surface possible manipulation signals.",
    problem:
      "Manipulated images and videos are easy to share and hard to judge by eye; users need a quick way to look at the technical signals behind a file.",
    objectives: [
      "Support common image and video formats in the browser",
      "Inspect metadata and available file characteristics",
      "Give a simple, risk-based reading of manipulation indicators",
    ],
    contribution: [
      "Designed and built the browser-based tool",
      "Implemented metadata inspection and heuristic indicators",
      "Designed the simple analysis interface",
    ],
    implementation: [
      "Accepts JPG, PNG, WEBP and MP4 files.",
      "Reads metadata and examines available file characteristics.",
      "Applies heuristic manipulation indicators.",
      "Presents a risk-based assessment to help interpret the signals.",
    ],
    tech: ["Browser-based web app", "Metadata inspection", "Heuristic analysis"],
    concepts: ["Digital forensics", "Metadata analysis", "File analysis", "Manipulation indicators"],
    features: ["JPG, PNG, WEBP, MP4 support", "Metadata inspection", "Risk-based assessment", "Simple interface"],
    status:
      "Heuristic-based prototype. It does not use a trained machine-learning model and cannot guarantee forensic authenticity.",
    note: "Heuristic prototype — not a guarantee of authenticity.",
    links: [
      { label: "GitHub repository", href: "https://github.com/siddhi-3105/VeriStat-Media-Forensics-Scanner", kind: "github" },
      { label: "Live website", href: "https://ornate-tarsier-75a3a9.netlify.app", kind: "live" },
    ],
  },
  {
    id: "personashield",
    title: "PersonaShield",
    categories: ["Web Security", "Digital Identity Protection", "OSINT"],
    badge: "Web project · Team of two",
    overview:
      "A web-based digital safety and identity protection project that helps users think about online trust and suspicious website indicators.",
    problem:
      "People often cannot tell whether a website or online resource is trustworthy, which exposes their identity and data.",
    objectives: [
      "Raise awareness of suspicious website indicators",
      "Introduce OSINT-related safety concepts",
      "Present the information in a friendly interface",
    ],
    contribution: [
      "Co-developed the web project with Mansi Patil",
      "Worked on the security-awareness content and OSINT concepts",
      "Helped design a user-friendly interface",
    ],
    implementation: [
      "Front-end web project deployed as a live website.",
      "Presents information about potentially unsafe online resources.",
      "No backend functionality or third-party security integrations are claimed.",
    ],
    tech: ["Web front-end", "Netlify hosting"],
    concepts: ["Online trust", "Suspicious website indicators", "OSINT", "Security awareness", "Digital identity protection"],
    features: ["Awareness-oriented content", "User-friendly interface", "Live deployment"],
    status: "Live web project, developed in collaboration with Mansi Patil.",
    links: [{ label: "Live website", href: "https://shieldcheckweb.netlify.app", kind: "live" }],
  },
  {
    id: "iot-sentinel",
    title: "IoT Sentinel – Honeypot Analyzer",
    categories: ["IoT Security", "Honeypot Monitoring", "Threat Analysis"],
    badge: "Prototype · Synthetic data",
    context: "Built for Avishkar, a college-level competition",
    overview:
      "A prototype for analysing honeypot-related security events, built for the Avishkar college-level competition.",
    problem:
      "Honeypots generate many connection and attack records; without organisation it is hard to see attacker behaviour and IoT risks.",
    objectives: [
      "Organise honeypot-style events for monitoring and analysis",
      "Examine suspicious connection attempts",
      "Understand attacker activity and IoT security risks",
    ],
    contribution: [
      "Built the analyser prototype",
      "Prepared simulated data and synthetic logs",
      "Organised security events for review",
    ],
    implementation: [
      "Synthetic logs simulate honeypot activity.",
      "Suspicious connection attempts and attack-event records are examined.",
      "Events are organised for monitoring and analysis.",
    ],
    tech: ["Synthetic log data", "Event analysis"],
    concepts: ["Honeypots", "Threat analysis", "IoT security risk", "Security monitoring"],
    features: ["Synthetic honeypot logs", "Event organisation", "Connection attempt review"],
    status:
      "Prototype using synthetic data only. It does not monitor production honeypots or real-world attack traffic.",
    note: "Uses synthetic data — no real attack traffic.",
    links: [
      { label: "GitHub repository", href: "https://github.com/siddhi-3105/IoT-Sentinel-Honeypot-Analyzer", kind: "github" },
    ],
  },
];

export type Level = "Working Knowledge" | "Familiar" | "Practical Exposure";
export type SkillGroup = { title: string; icon: string; items: [string, Level][] };

export const skillGroups: SkillGroup[] = [
  {
    title: "Cybersecurity Domains",
    icon: "shield",
    items: [
      ["Network Security", "Working Knowledge"],
      ["Vulnerability Assessment", "Working Knowledge"],
      ["Penetration Testing Fundamentals", "Familiar"],
      ["SOC Operations", "Familiar"],
      ["Blue Team Fundamentals", "Familiar"],
      ["Threat Detection", "Working Knowledge"],
      ["Incident Response Fundamentals", "Familiar"],
      ["Security Monitoring", "Working Knowledge"],
      ["Security Assessment", "Working Knowledge"],
      ["OSINT", "Familiar"],
      ["Email Security", "Working Knowledge"],
      ["IoT Security", "Practical Exposure"],
      ["Digital Media Forensics", "Practical Exposure"],
      ["Honeypot Analysis", "Practical Exposure"],
    ],
  },
  {
    title: "Networking",
    icon: "network",
    items: [
      ["TCP/IP", "Working Knowledge"],
      ["DNS", "Working Knowledge"],
      ["DHCP", "Working Knowledge"],
      ["HTTP/HTTPS", "Working Knowledge"],
      ["OSI Model", "Working Knowledge"],
      ["Subnetting", "Familiar"],
      ["Ports and Protocols", "Working Knowledge"],
      ["Network Traffic Analysis", "Working Knowledge"],
      ["Firewall Fundamentals", "Familiar"],
    ],
  },
  {
    title: "Linux & Operating Systems",
    icon: "terminal",
    items: [
      ["Red Hat Enterprise Linux", "Working Knowledge"],
      ["Kali Linux", "Working Knowledge"],
      ["Ubuntu", "Familiar"],
      ["Windows", "Familiar"],
      ["User & Group Management", "Working Knowledge"],
      ["File Permissions", "Working Knowledge"],
      ["SSH", "Working Knowledge"],
      ["SELinux Fundamentals", "Familiar"],
      ["Package Management", "Working Knowledge"],
    ],
  },
  {
    title: "Security Concepts & Technologies",
    icon: "key",
    items: [
      ["SIEM Fundamentals", "Familiar"],
      ["Log Analysis", "Familiar"],
      ["SPF", "Working Knowledge"],
      ["DKIM", "Working Knowledge"],
      ["DMARC", "Working Knowledge"],
      ["Email Authentication", "Working Knowledge"],
      ["Network Reconnaissance", "Working Knowledge"],
      ["Vulnerability Identification", "Working Knowledge"],
      ["Security Event Analysis", "Familiar"],
    ],
  },
];

export const tools = [
  { name: "Nmap", level: "Working Knowledge", use: "Host discovery, port scanning and service enumeration in lab environments." },
  { name: "Wireshark", level: "Working Knowledge", use: "Capturing and analysing network traffic and packets." },
  { name: "Kali Linux", level: "Working Knowledge", use: "Security utilities and lab testing platform." },
  { name: "Red Hat Enterprise Linux", level: "Working Knowledge", use: "System administration and command-line practice." },
  { name: "Burp Suite", level: "Familiar", use: "Web application security testing fundamentals." },
  { name: "Metasploit", level: "Familiar", use: "Exploitation framework used for learning in labs." },
  { name: "Nessus", level: "Familiar", use: "Vulnerability scanning and assessment." },
  { name: "Splunk", level: "Familiar", use: "SIEM fundamentals and log analysis concepts." },
];

export const devStack = ["Python", "Flask", "Scapy", "SQLite", "Flask-SocketIO"];

export type Cert = {
  name: string;
  org: string;
  type: "Certificate" | "Course completion" | "Training" | "Practical learning";
  detail?: string;
  issued?: string;
  credentialId?: string;
  link?: string;
};

export const certGroups: { title: string; blurb: string; items: Cert[] }[] = [
  {
    title: "Certificates",
    blurb: "Certificates with an issuing organisation and credential details.",
    items: [
      {
        name: "Introduction to Artificial Intelligence",
        org: "365 Data Science",
        type: "Certificate",
        issued: "13 November 2026",
        credentialId: "CC-B60C0A3366",
      },
    ],
  },
  {
    title: "Courses & Learning Completions",
    blurb: "Completed courses and self-paced learning. These are not accredited professional certifications.",
    items: [
      { name: "Data & Data Science", org: "365 Data Science", type: "Course completion" },
      { name: "Understanding Cloud Computing", org: "365 Data Science", type: "Course completion" },
      { name: "LFS101 – Introduction to Linux", org: "Linux Foundation", type: "Course completion" },
      { name: "LFD125 – Security for Software Development Managers", org: "Linux Foundation", type: "Course completion" },
      { name: "LFEL1010 – XSS Exploits and Defenses", org: "Linux Foundation", type: "Course completion" },
      { name: "RH124 – Red Hat System Administration I", org: "Red Hat", type: "Course completion", detail: "Red Hat Enterprise Linux administration learning and practical training. Not an RHCSA or RHCE certification." },
      { name: "RH134 – Red Hat System Administration II", org: "Red Hat", type: "Course completion", detail: "Red Hat Enterprise Linux administration learning and practical training. Not an RHCSA or RHCE certification." },
      { name: "EU Cyber Resilience Act", org: "OpenSSF", type: "Course completion", detail: "Open source security learning." },
      { name: "Open Source Security", org: "OpenSSF", type: "Course completion" },
      { name: "Cybersecurity", org: "Asian Development Bank Institute (ADBI)", type: "Course completion" },
      { name: "Digital Public Infrastructure (DPI)", org: "Asian Development Bank Institute (ADBI)", type: "Course completion" },
      { name: "Public-Private Partnership (PPP)", org: "Asian Development Bank Institute (ADBI)", type: "Course completion" },
      { name: "Interview Skills", org: "TCS iON", type: "Course completion" },
      { name: "Presentation Skills", org: "TCS iON", type: "Course completion" },
    ],
  },
  {
    title: "Training & Practical Learning",
    blurb: "Instructor-led or lab-based training programmes.",
    items: [
      { name: "Web Development Training – Grade A", org: "Softzeal / Nashik Municipal Corporation / Skill India", type: "Training", detail: "Achieved Grade A." },
      { name: "Networking & CCNA-oriented learning", org: "IRT Technologies", type: "Training", detail: "CCNA-oriented learning only; not an official Cisco CCNA certification." },
      { name: "Red Hat Linux administration training", org: "IRT Technologies", type: "Training" },
      { name: "ICPT practical labs", org: "Practical learning", type: "Practical learning", detail: "Practical labs completed." },
    ],
  },
];

export const education = {
  degree: "B.Sc. Cyber and Digital Science",
  college: "KTHM College, Nashik",
  university: "Savitribai Phule Pune University (SPPU)",
  period: "2024 – 2027",
  status: "Currently in Third Year",
  focus: [
    "Cybersecurity fundamentals",
    "Digital science and forensics",
    "Networking and operating systems",
    "Hands-on projects and internships alongside coursework",
  ],
};

export const training = {
  org: "TechnoHack Institute",
  programme: "Cyber Security Industrial Training Programme",
  duration: "One week",
  year: "2025",
  areas: ["Ethical Hacking", "Cybersecurity Fundamentals"],
  recognition: "Best Performer",
};
