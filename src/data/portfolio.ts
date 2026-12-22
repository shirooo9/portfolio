export interface Project {
  index: string
  title: string
  category: string
  year: number
  summary: string
  highlights: string[]
  techStack: string[]
  repositoryStatus?: string
  links?: { github?: string; demo?: string; caseStudy?: string }
}

export interface Portfolio {
  identity: {
    fullName: string
    handle: string
    roleHeadline: string
    tagline: string
    status: string
    location: string
    email: string
    github: string
    linkedin: string
    cvUrl?: string
  }
  stats: { label: string; value: string }[]
  about: { bio: string; now: string[] }
  expertise: { title: string; description: string; tags: string[] }[]
  projects: Project[]
  techStack: { category: string; items: string[] }[]
  contact: { heading: string; subtext: string }
}

export const portfolio: Portfolio = {
  identity: {
    fullName: 'Imam Riyanto',
    handle: 'imam.dev',
    roleHeadline: 'Mechatronics & AI Engineer · Industrial Digitalization & Full-Stack Builder',
    tagline: 'Bridging shop-floor industrial hardware, real-time data pipelines, and clean web applications.',
    status: 'Open to Engineering & Software Opportunities',
    location: 'Bekasi / West Java, Indonesia',
    email: 'maximalibra090@gmail.com',
    github: 'https://github.com/shirooo9',
    linkedin: 'https://linkedin.com/in/imamriyanto',
  },
  stats: [
    {
      label: 'Focus',
      value: 'IIoT, Full-Stack & Automation',
    },
    {
      label: 'Production Systems',
      value: '4+ Deployed Shop-Floor & Web Solutions',
    },
    {
      label: 'Devices Integrated',
      value: '20+ Industrial HMIs, Sensors & Lab Instruments',
    },
    {
      label: 'Background',
      value: 'Mechatronics & Artificial Intelligence',
    },
  ],
  about: {
    bio: 'I am a Mechatronics and Artificial Intelligence undergraduate focused on turning manual, fragmented manufacturing workflows into reliable software and connected hardware systems. I enjoy working across the full stack—from soldering custom serial interfaces and reading Modbus/MQTT telemetry to shipping containerized web apps and databases that operators actually rely on every day.',
    now: [
      'Finalizing undergraduate thesis (Tugas Akhir) on industrial web-to-HMI digitalization systems.',
      'Wrapping up Production Digitalization internship work across pharmaceutical manufacturing lines.',
      'Exploring lightweight self-hosted IIoT architectures and AI-assisted developer workflows.',
    ],
  },
  expertise: [
    {
      title: 'Industrial Digitalization & IIoT',
      description: 'Connecting shop-floor machines, HMIs, and lab instruments into reliable automated data pipelines without heavy commercial middleware.',
      tags: ['Modbus TCP', 'MQTT', 'Node-RED', 'RS-232 / Serial'],
    },
    {
      title: 'Full-Stack Web Systems',
      description: 'Building responsive operational dashboards, REST APIs, and relational database backends containerized for straightforward deployment.',
      tags: ['React', 'Node.js', 'TypeScript', 'PostgreSQL'],
    },
    {
      title: 'Embedded & Hardware Prototyping',
      description: 'Designing custom microcontroller bridges, protocol converters, and hardware fixtures to modernize legacy equipment.',
      tags: ['Arduino', 'C/C++', 'DB25 / Parallel', '3D Printing'],
    },
    {
      title: 'Vision Inspection & Automation',
      description: 'Integrating industrial vision sensors and automated validation scripts to catch defects and anomalies early.',
      tags: ['Keyence IV4', 'Python', 'Apps Script', 'Linux / Docker'],
    },
  ],
  projects: [
    {
      index: '01',
      title: 'E-Labeling Web & HMI Integration System',
      category: 'Full-Stack · IIoT',
      year: 2026,
      summary: 'Containerized web platform integrated with ~20 Mitsubishi GOT2000 HMIs to replace paper-based equipment status labels with automated digital labeling and validation.',
      highlights: [
        'Built React frontend, Node.js/Express REST API, and PostgreSQL 18 backend running via Docker Compose.',
        'Engineered Modbus TCP register mapping (GD / holding registers) for real-time batch and equipment status sync across production lines.',
        'Implemented dual-operator password verification, hold-time expiration logic, and role-based access control (RBAC) aligned with URS requirements.',
      ],
      techStack: ['React', 'Node.js', 'PostgreSQL', 'Modbus TCP', 'Docker', 'GT Designer3'],
    },
    {
      index: '02',
      title: 'Electronic In-Process Control (E-IPC) Data Acquisition',
      category: 'IIoT · Backend',
      year: 2026,
      summary: 'Automated multi-line data acquisition infrastructure capturing live measurement data from analytical scales, hardness testers, and moisture analyzers into centralized databases.',
      highlights: [
        'Developed resilient Python serial-to-USB ingestion services managed via Linux systemd on Ubuntu mini PCs.',
        'Eliminated manual transcription errors across Lines 2 & 3 by parsing live RS-232 outputs directly into structured SQL logs.',
        'Authored 5 User Requirement Specification (URS) documents covering analytical, disintegration, hardness, moisture, and leak-testing instruments.',
      ],
      techStack: ['Python', 'Linux systemd', 'Serial / RS-232', 'MariaDB', 'Ubuntu'],
      repositoryStatus: 'Internal / Private',
    },
    {
      index: '03',
      title: 'Automated Silica Gel Vision Inspection Pipeline',
      category: 'Vision · IIoT',
      year: 2026,
      summary: 'Real-time inline quality inspection system on a high-speed bottling conveyor using an industrial vision sensor and lightweight telemetry streaming.',
      highlights: [
        'Configured and calibrated a Keyence IV4 vision sensor to verify silica gel packet presence on moving bottling lines.',
        'Streamed structured JSON detection payloads over MQTT into Node-RED for live monitoring and event logging.',
        'Designed a lightweight, self-hosted telemetry architecture without proprietary middleware lock-in.',
      ],
      techStack: ['Keyence IV4', 'MQTT', 'Node-RED', 'JSON', 'IIoT'],
      repositoryStatus: 'Internal / Private',
    },
    {
      index: '04',
      title: 'Custom Parallel-to-Serial Legacy Instrument Converter',
      category: 'Hardware · Embedded',
      year: 2026,
      summary: 'Low-cost custom hardware bridge enabling legacy parallel-port laboratory testers to stream digital measurement printouts directly to modern PCs.',
      highlights: [
        'Engineered and soldered a custom DB25 male-to-Arduino Nano V3 (USB-C) hardware interface.',
        'Captured parallel printer port signals from a Pharma Test PTZ AUTO 4 disintegration tester and translated them into clean serial data streams.',
        'Enabled legacy equipment integration into the plant\'s digital E-IPC pipeline at a fraction of commercial adapter cost.',
      ],
      techStack: ['Arduino Nano', 'C/C++', 'DB25 Parallel', 'Serial / UART', 'Soldering'],
    },
  ],
  techStack: [
    {
      category: 'Languages',
      items: ['TypeScript', 'JavaScript', 'Python', 'C/C++', 'SQL'],
    },
    {
      category: 'Web & Databases',
      items: ['React', 'Node.js', 'Express', 'Tailwind CSS', 'PostgreSQL', 'MariaDB'],
    },
    {
      category: 'Industrial & IIoT',
      items: [
        'Modbus TCP',
        'MQTT',
        'Node-RED',
        'RS-232 / Serial',
        'Mitsubishi GOT2000 (GT Designer3)',
        'Keyence IV4',
      ],
    },
    {
      category: 'Hardware & Prototyping',
      items: ['Arduino', 'Embedded Interfacing', 'DB25 / UART', '3D Printing'],
    },
    {
      category: 'DevOps & Environment',
      items: ['Docker / Docker Compose', 'Linux (Ubuntu, systemd, SSH)', 'WSL', 'Git'],
    },
  ],
  contact: {
    heading: 'Let\'s build something reliable.',
    subtext: 'Open to discussing Mechatronics, Industrial Digitalization, IIoT, or Full-Stack engineering opportunities.',
  },
}
