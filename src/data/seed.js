// Procedural SVG artwork helpers for fallback icons/banners when no custom photo is uploaded
export function makeHoloAvatar(initials, accent = '#00C8FF', secondary = '#8055FF') {
  const safe = String(initials || 'W').slice(0, 2).toUpperCase();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${accent}" stop-opacity="0.32"/>
        <stop offset="100%" stop-color="${secondary}" stop-opacity="0.45"/>
      </linearGradient>
    </defs>
    <rect width="160" height="160" rx="24" fill="#080f24"/>
    <rect x="6" y="6" width="148" height="148" rx="20" fill="url(#g)" stroke="${accent}" stroke-width="2" stroke-opacity="0.6"/>
    <path d="M18 40 H52 M108 120 H142 M18 120 H36" stroke="${accent}" stroke-width="2" stroke-opacity="0.45"/>
    <circle cx="80" cy="80" r="46" fill="none" stroke="${secondary}" stroke-width="1.5" stroke-dasharray="6 4"/>
    <text x="80" y="92" text-anchor="middle" fill="#F5F7FF" font-family="Orbitron, sans-serif" font-weight="700" font-size="42">${safe}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export function makeHoloBanner(title, tag, accent = '#00C8FF', secondary = '#8055FF') {
  const safeTitle = String(title || 'WARDENCLYFFE LAB').replace(/[<>&"]/g, '').slice(0, 26);
  const safeTag = String(tag || 'LAB MODULE').replace(/[<>&"]/g, '').slice(0, 22);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#050811"/>
        <stop offset="55%" stop-color="#0c1532"/>
        <stop offset="100%" stop-color="#140f33"/>
      </linearGradient>
      <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse">
        <path d="M 32 0 L 0 0 0 32" fill="none" stroke="${accent}" stroke-opacity="0.14" stroke-width="1"/>
      </pattern>
    </defs>
    <rect width="640" height="360" fill="url(#bg)"/>
    <rect width="640" height="360" fill="url(#grid)"/>
    <circle cx="515" cy="110" r="90" fill="${secondary}" fill-opacity="0.16"/>
    <circle cx="515" cy="110" r="64" fill="none" stroke="${accent}" stroke-width="2" stroke-dasharray="8 6"/>
    <circle cx="515" cy="110" r="34" fill="${accent}" fill-opacity="0.22" stroke="${accent}" stroke-width="2"/>
    <path d="M40 285 L220 285 L245 260 L480 260" fill="none" stroke="${accent}" stroke-width="2" stroke-opacity="0.65"/>
    <text x="40" y="96" fill="${accent}" font-family="monospace" font-size="14" letter-spacing="3">${safeTag.toUpperCase()}</text>
    <text x="40" y="152" fill="#F5F7FF" font-family="sans-serif" font-weight="700" font-size="25">${safeTitle}</text>
    <text x="40" y="318" fill="#98A6C8" font-family="monospace" font-size="12">WARDENCLYFFE // SCIENTIFIC INNOVATION UNIT</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

// Official 7 Pillars of WARDENCLYFFE CLUB
export const CLUB_DOMAINS = [
  {
    id: 'Electronics',
    name: 'Electronics',
    icon: 'cpu',
    accent: '#00C8FF',
    summary: 'Analog & digital circuits, PCB design, power electronics, signal testing, and hardware diagnostics.',
    details:
      'Members design circuits and PCBs, solder SMD and through-hole components, inspect waveforms, and transform concepts into working electronic hardware.',
    tools: ['KiCad', 'Oscilloscopes', 'Microcontrollers', 'Power Regulation', 'Soldering Bench'],
  },
  {
    id: 'Arduino',
    name: 'Arduino',
    icon: 'circuit-board',
    accent: '#34E2FF',
    summary: 'Rapid embedded prototyping with sensors, actuators, wireless telemetry, and smart automation.',
    details:
      'From foundational sensor circuits to real-time IoT nodes, our Arduino track bridges code and physical hardware through hands-on experimentation.',
    tools: ['Arduino C++', 'I2C / SPI / UART', 'Wireless Telemetry', 'Sensor Integration', 'Motor Control'],
  },
  {
    id: 'Programming',
    name: 'Programming',
    icon: 'code-2',
    accent: '#6E8BFF',
    summary: 'Software engineering, algorithms, web platforms, APIs, and simulation tooling.',
    details:
      'We build real software systems, embedded firmware, web interfaces, and technical utilities using modern engineering practices.',
    tools: ['Python', 'C / C++', 'JavaScript / Web', 'Git', 'APIs & Databases'],
  },
  {
    id: 'Linux',
    name: 'Linux',
    icon: 'terminal',
    accent: '#8055FF',
    summary: 'System administration, open-source infrastructure, containers, networking, and security.',
    details:
      'Inside the Linux bay, members master the command line, manage open-source environments, automate workflows, and explore system architecture.',
    tools: ['Linux CLI', 'Bash Scripting', 'Docker', 'Networking', 'Open Source'],
  },
  {
    id: 'AI',
    name: 'AI',
    icon: 'brain-circuit',
    accent: '#A96BFF',
    summary: 'Machine learning, computer vision, edge inference, and intelligent data systems.',
    details:
      'Our AI track explores applied machine learning, vision pipelines for robotics, and intelligent tools built by club researchers.',
    tools: ['Python', 'PyTorch', 'OpenCV', 'Edge AI', 'Data Modeling'],
  },
  {
    id: 'Robotics',
    name: 'Robotics',
    icon: 'bot',
    accent: '#00E5B8',
    summary: 'Autonomous systems, mechatronics, kinematics, navigation, and robotics challenges.',
    details:
      'Combining mechanical design, motor control, embedded processing, and perception sensors to engineer autonomous machines.',
    tools: ['ROS2', 'CAD / 3D Printing', 'PID Control', 'Embedded Firmware', 'Sensors'],
  },
  {
    id: 'Innovation',
    name: 'Innovation',
    icon: 'sparkles',
    accent: '#FF70D9',
    summary: 'Cross-disciplinary R&D, hackathons, science outreach, and turning ideas into real demos.',
    details:
      'Innovation unites all six technical domains—taking student ideas from initial sketches to functional prototypes and live demonstrations.',
    tools: ['Prototyping', 'Hardware-Software Integration', 'Technical Collaboration', 'Live Demos'],
  },
];

// Clean real-world starting state — NO fake members, projects, events, or requests.
// Real entries are uploaded and managed through the Admin Command Dashboard.
export const DEFAULT_REAL_DATA = {
  siteContent: {
    id: 'main',
    club_name: 'WARDENCLYFFE',
    tagline: 'THE DIGITAL UNIVERSE',
    slogan_primary: 'Explore. Learn. Innovate.',
    slogan_secondary: 'Think Beyond. Build Beyond.',
    about_title: 'A Universe of Science, Technology & Innovation',
    about_description:
      'WARDENCLYFFE CLUB is a scientific and technology club uniting students passionate about electronics, Arduino, programming, Linux, artificial intelligence, robotics, and innovation. Our laboratory serves as a real collaborative space to learn, experiment, and build functional projects.',
    mission:
      'Empower students to explore science and engineering through practical workshops, peer collaboration, and hands-on technical projects.',
    vision:
      'Cultivate a leading innovation community where curiosity turns into real hardware, software, and scientific impact.',
    values: [
      'Explore',
      'Learn',
      'Innovate',
      'Scientific Curiosity',
      'Collaborative Engineering',
    ],
    stats: {
      members: 0,
      projects: 0,
      workshops: 0,
      domains: 7,
    },
    contact_email: 'wardenclyffetowerclub@gmail.com',
    location: 'WARDENCLYFFE Club Headquarters',
  },
  members: [],
  projects: [],
  events: [],
  joinRequests: [],
};
