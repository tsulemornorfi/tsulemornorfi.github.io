type Project = {
  title: string;
  description: string;
  technologies: string[];
  url?: string;
};

// Portfolio content adapted from the resume.
export const portfolio = {
  name: 'Tee Wen Rui',
  headline: 'Building software and cloud infrastructure.',
  introduction:
    'I’m Wen Rui, a Computer Science undergraduate at the National University of Singapore. I work with React, TypeScript, Java, Spring Boot, AWS, and Kubernetes. I’m open to frontend, backend, full-stack, and cloud engineering roles.',
  education: {
    school: 'National University of Singapore',
    degree: 'Bachelor of Computing in Computer Science',
    period: 'Aug 2023 – Expected Jun 2027',
    specialisation: 'Database Systems',
    coursework: [
      'CS2102 — Database Systems',
      'CS3223 — Database Systems Implementation',
      'CS2103T — Software Engineering',
    ],
  },
  skills: [
    {
      category: 'Languages',
      items: ['Java', 'TypeScript', 'Python', 'SQL', 'Kotlin', 'C', 'HTML/CSS'],
    },
    {
      category: 'Frameworks',
      items: ['Spring Boot', 'NestJS', 'React', 'Vue', 'Express'],
    },
    {
      category: 'Databases & messaging',
      items: ['PostgreSQL', 'MongoDB', 'Redis', 'SQLite', 'RabbitMQ'],
    },
    {
      category: 'Cloud & DevOps',
      items: [
        'AWS',
        'Kubernetes',
        'Docker',
        'Terraform',
        'GitLab CI/CD',
        'ArgoCD',
        'Git',
        'Linux',
      ],
    },
    {
      category: 'Identity & access',
      items: ['Auth0', 'Microsoft Entra ID', 'AWS IAM Identity Center', 'JWT'],
    },
  ],
  email: 'teewenrui31@gmail.com',
  linkedin: 'https://www.linkedin.com/in/tee-wen-rui/',
  experience: [
    {
      company: 'PhillipCapital',
      role: 'Software Engineering Intern',
      period: 'May 2026 – Nov 2026',
      highlights: [
        'Reduced PostgreSQL connections by approximately 95% across 13 production services with Amazon RDS Proxy, enabling a move from db.t3.large to db.t3.small with estimated monthly instance and proxy savings of 59%.',
        'Built a Java 21 and Spring Boot risk service to centralise trade and withdrawal checks, block requests when required checks fail, and evaluate rules before enforcement.',
        'Delivered a React and NestJS admin portal with role-based access and audit logs, and unified staff sign-in across the portal, AWS, and ArgoCD using Microsoft Entra ID, Auth0, and AWS IAM Identity Center.',
        'Migrated live tokenised-fund services from EC2 to EKS and GitOps without data loss, provisioning container repositories with Terraform and verifying database and file checksums.',
        'Built GitLab CI/CD and ArgoCD pipelines to launch 11 live-trading services on Amazon EKS, and coordinated production releases across 14 repositories.',
        'Implemented versioned agreement signing with step-up MFA and a write-once evidence store retaining records for seven years.',
        'Hardened production ingress with Cloudflare Full (Strict), a TLS 1.2 minimum, and subnet network ACLs restricting web access to Cloudflare address ranges.',
        'Built a one-command Tilt development environment with live reload and sub-minute rebuilds, plus integration tests across RabbitMQ, PostgreSQL, and Redis.',
      ],
    },
  ],
  projects: [
    {
      title: 'Tsulemusic',
      description:
        'A full-stack music player with local audio streaming, playlists, queues, playback controls, and audio-file metadata extraction.',
      technologies: ['Vue 3', 'TypeScript', 'Express', 'MongoDB'],
      url: 'https://github.com/tsulemornorfi/tsulemusic',
    },
    {
      title: 'SGBusArrival',
      description:
        'An Android app for live Singapore bus arrivals using LTA DataMall and Retrofit. Includes cached stops and routes, nearby stops on Google Maps, search, and favourites.',
      technologies: ['Kotlin', 'Retrofit', 'Room / SQLite', 'Google Maps'],
      url: 'https://github.com/tsulemornorfi/SGBusArrival',
    },
    {
      title: 'PeerLink',
      description:
        'A study-partner matching platform built for NUS Orbital 2024, with JWT authentication, matching, session scheduling, task management, and WebSocket chat.',
      technologies: ['React', 'TypeScript', 'Spring Boot', 'MongoDB'],
      url: 'https://github.com/tsulemornorfi/PeerLink',
    },
  ] satisfies Project[],
};

export type { Project };
