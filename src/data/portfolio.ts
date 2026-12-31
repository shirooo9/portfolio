export const aboutLink = { id: 'about', label: 'About' } as const
export const experienceLink = { id: 'experience', label: 'Experience' } as const
export const workLink = { id: 'work', label: 'Work' } as const
export const stackLink = { id: 'stack', label: 'Skills' } as const
export const contactLink = { id: 'contact', label: 'Contact' } as const

export const navigation = [
  aboutLink,
  experienceLink,
  workLink,
  stackLink,
  contactLink,
] as const

export const workAction = 'View Selected Work'
export const stackHeading = 'Tech Stack'
export const skillLabels = {
  heading: stackLink.label,
  subtitle: 'Industrial automation, embedded systems, backend services and web tools.',
  context: 'Context',
  applied: 'Applied to',
  previous: 'Previous category',
  next: 'Next category',
} as const

export const contactLabels = {
  send: 'Send an email',
  sections: 'Sections',
  elsewhere: 'Elsewhere',
  together: 'Work together',
  getInTouch: 'Get in touch',
  copy: 'Copy Email',
  copied: 'Copied!',
  manual: 'Copy unavailable. Select the address to copy it manually.',
  github: 'GitHub',
  linkedin: 'LinkedIn',
  email: 'Email',
  top: 'Back to top',
} as const

export const workLabels = {
  image: 'Image',
  pause: 'Pause slideshow',
  play: 'Play slideshow',
  summary: 'Summary',
  highlights: 'Highlights',
  stack: stackHeading,
  links: { github: 'GitHub', caseStudy: 'Case Study', demo: 'Live Demo' },
} as const

export const aboutLabels = {
  identity: 'Identity / Dossier',
  intro: 'Intro',
  now: 'Now',
  building: 'Building',
  focus: 'Focus',
  status: 'Status',
  ethos: 'Ethos',
  certifications: 'Certifications',
} as const

export interface Project {
  index: string
  imageFolder: string
  title: string
  category: string
  year?: number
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
    greeting: string
    roleHeadline: string
    tagline: string
    focusTags: string[]
    status: string
    location: string
    email: string
    github: string
    linkedin: string
    cvUrl?: string
  }
  stats: { label: string; value: string }[]
  about: {
    statement: string
    intro: string
    building: string
    focus: string
    tags: string[]
    ethos: string
    certifications: string[]
  }
  experience: {
    heading: string
    subtitle: string
    roles: {
      start: string
      end: string
      title: string
      company: string
      description: string
    }[]
  }
  projects: Project[]
  techStack: {
    category: string
    summary: string
    items: string[]
    context: string
    applications: string[]
  }[]
  contact: { heading: string; subtext: string }
}

export const portfolio: Portfolio = {
  identity: {
    fullName: 'Imam Riyanto',
    handle: 'imam.dev',
    greeting: '👋 Nice to meet you',
    roleHeadline: 'Mechatronics & AI Engineer · Industrial IoT, OT/IT Integration & Backend Engineering',
    tagline: 'I connect factory equipment to software that tracks production, captures measurements and flags defects.',
    focusTags: ['Industrial IoT', 'OT/IT', 'Backend', 'Automation'],
    status: 'Available for work',
    location: 'Jakarta, Indonesia',
    email: 'maximalibra090@gmail.com',
    github: 'https://github.com/shirooo9',
    linkedin: 'https://www.linkedin.com/in/imam-riyanto',
  },
  get stats() {
    return [
      { label: 'Year building', value: '1' },
      { label: 'Projects', value: String(this.projects.length) },
      { label: 'Companies', value: String(new Set(this.experience.roles.map(role => role.company)).size) },
      { label: 'GPA', value: '3.63' },
    ]
  },
  about: {
    statement: 'I build software for the factory floor.',
    intro: 'I’m Imam, a Mechatronics and Artificial Intelligence student at Universitas Pendidikan Indonesia in Purwakarta. I connect industrial equipment to the software operators use every day.',
    building: 'Electronic labels and inspection tools',
    focus: 'Industrial IoT and backend engineering',
    tags: ['Modbus TCP', 'Node-RED', 'Go', 'Machine Vision', 'PLCs'],
    ethos: 'There’s hard work, and then there’s insanely hard work.',
    certifications: [
      'Google for Education · Certified Educator Level 1 (Indonesian), Nov 2025',
      'Cognitive Class · Data Analysis with Python, Dec 2025',
      'IBM · Python for Data Science, Dec 2025',
    ],
  },
  experience: {
    heading: 'Trajectory',
    subtitle: 'From wiring control panels to building production software.',
    roles: [
      {
        start: 'Feb 2026',
        end: 'Aug 2026',
        title: 'Electrical Engineer Intern',
        company: 'PT. Andalan Utama Teknologi Otomasi (AUTO)',
        description: 'I wired control panels, drew electrical schematics and helped commission Beckhoff PLCs and Cognex barcode readers for parcel identification.',
      },
      {
        start: 'Sep 2026',
        end: 'Present',
        title: 'Production Digitalization Intern',
        company: 'PT. Saka Farma Laboratories (Kalbe Consumer Health)',
        description: 'I build electronic labels for 21 HMIs, collect readings from production instruments and automate bottle inspection reports.',
      },
    ],
  },
  projects: [
    {
      index: '01',
      imageFolder: '01-e-label',
      title: 'E-Label System',
      category: 'Web · Industrial IoT',
      year: 2026,
      summary: 'At PT. Saka Farma Laboratories, I built an electronic labeling system that connects a web application to 21 Mitsubishi HMIs across 3 production lines.',
      highlights: [
        'Built the operator interface in React.',
        'Developed the backend in Go with PostgreSQL for label data.',
        'Connected the application to the Mitsubishi HMIs over Modbus TCP.',
      ],
      techStack: ['Go', 'React', 'PostgreSQL', 'Modbus TCP', 'Mitsubishi HMI'],
    },
    {
      index: '02',
      imageFolder: '02-silica-gel',
      title: 'Silica Gel Inspection',
      category: 'Machine Vision',
      year: 2026,
      summary: 'I built a Node.js dashboard at PT. Saka Farma Laboratories to track 3 types of bottle defects across 4 product variants.',
      highlights: [
        'Integrated a Keyence IV4 vision sensor to capture inspection results.',
        'Automated PDF batch reports with photos of rejected bottles.',
        'Stored inspection data locally during database outages.',
      ],
      techStack: ['Node.js', 'Keyence IV4'],
      repositoryStatus: 'Internal / Private',
    },
    {
      index: '03',
      imageFolder: '03-e-ipc',
      title: 'Electronic In-Process Control (E-IPC)',
      category: 'Industrial IoT',
      year: 2026,
      summary: 'At PT. Saka Farma Laboratories, I automated the collection of instrument readings across 3 tablet production lines.',
      highlights: [
        'Built 7 data pipelines with Python and Node-RED.',
        'Captured readings from analytical scales, hardness testers and moisture analyzers.',
        'Kept the existing receipt printers working alongside digital collection.',
      ],
      techStack: ['Python', 'Node-RED', 'RS-232'],
      repositoryStatus: 'Internal / Private',
    },
    {
      index: '04',
      imageFolder: '04-firefighting-robot',
      title: 'Firefighting Robot',
      category: 'Robotics · Vision',
      summary: 'I built a robot that follows a marked path while looking for fire.',
      highlights: [
        'Used PID control to correct the robot’s position relative to the line.',
        'Implemented real-time fire detection with Python and OpenCV.',
      ],
      techStack: ['Python', 'OpenCV', 'PID'],
    },
    {
      index: '05',
      imageFolder: '05-smart-door-lock',
      title: 'Smart Door Lock System',
      category: 'Embedded Systems',
      summary: 'As a research assistant on a faculty project, I built a prototype that lets users operate a door lock from a mobile app.',
      highlights: [
        'Used an ESP32 to control a solenoid lock.',
        'Connected the mobile app to the prototype so users could operate the lock remotely.',
      ],
      techStack: ['ESP32', 'Solenoid lock'],
    },
    {
      index: '06',
      imageFolder: '06-yamaha-fortuna',
      title: 'Yamaha Fortuna Cirebon Website',
      category: 'Web Development',
      summary: 'I developed a dynamic company profile website for Yamaha Fortuna Cirebon.',
      highlights: [
        'Built the web application with Laravel.',
        'Styled the pages with Tailwind CSS.',
        'Used PostgreSQL to store the site’s data.',
      ],
      techStack: ['Laravel', 'Tailwind CSS', 'PostgreSQL'],
    },
  ],
  techStack: [
    {
      category: 'Industrial Automation & Electrical',
      summary: 'PLC configuration, operator interfaces and machine vision.',
      items: [
        'Mitsubishi GOT2000',
        'GT Designer3',
        'Beckhoff',
        'Omron',
        'Siemens',
        'Weintek',
        'Cognex DataMan 380',
        'Keyence IV4',
        'Electrical schematics',
        'Panel wiring',
      ],
      context: 'Factory automation and inspection',
      applications: [
        'Wired control panels and drew electrical schematics at AUTO.',
        'Helped commission Beckhoff PLCs and Cognex barcode readers.',
        'Integrated a Keyence IV4 sensor for bottle inspection.',
      ],
    },
    {
      category: 'IoT and Embedded Systems',
      summary: 'Device communication, messaging and instrument data collection.',
      items: ['MQTT', 'RabbitMQ (AMQP)', 'Node-RED'],
      context: 'E-IPC and Smart Door Lock',
      applications: [
        'Collected instrument readings across three tablet lines.',
        'Built seven data pipelines with Python and Node-RED.',
        'Used an ESP32 to operate a solenoid lock from a mobile app.',
      ],
    },
    {
      category: 'Backend & Databases',
      summary: 'Backend services and relational databases for production systems.',
      items: [
        'Go (Gin)',
        'Python',
        'Node.js',
        'JavaScript',
        'C/C++',
        'SQL',
        'PostgreSQL',
        'MariaDB',
        'MySQL',
      ],
      context: 'E-Label and Silica Gel Inspection',
      applications: [
        'Built the E-Label backend in Go with PostgreSQL.',
        'Connected 21 Mitsubishi HMIs over Modbus TCP.',
        'Stored inspection results locally during database outages.',
      ],
    },
    {
      category: 'Web Frameworks & Tools',
      summary: 'Operator dashboards, company websites and deployment tools.',
      items: ['React', 'Tailwind CSS', 'Laravel', 'Docker', 'Nginx', 'Ubuntu Linux', 'Git'],
      context: 'E-Label and Yamaha Fortuna Cirebon',
      applications: [
        'Built the operator interface for electronic labels in React.',
        'Developed a company profile website with Laravel.',
        'Styled the website with Tailwind CSS.',
      ],
    },
  ],
  contact: {
    heading: 'Let\'s Build Something.',
    subtext: 'The fastest way to reach me is by email.',
  },
}
