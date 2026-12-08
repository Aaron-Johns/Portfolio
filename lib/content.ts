// All site copy lives here. Only verified figures: do not add metrics that
// are not on the resume, a certificate or the project notes.

export type LogKind = 'Work' | 'Competition' | 'Project' | 'Role' | 'Training';

export type LogEntry = {
  date: string;
  kind: LogKind;
  title: string;
  org: string;
  status?: string;
  points: { label?: string; text: string }[];
  stack?: string[];
  /** Path under /public to a web copy of the certificate. */
  certificate?: string;
};

/**
 * Everything, newest first. Dates come from certificates where one exists.
 * Entries with only a year sit at the top of that year.
 */
export const FLIGHT_LOG: LogEntry[] = [
  {
    date: 'Sep–Dec 2026',
    kind: 'Work',
    title: 'Automation Intern',
    org: 'Ajio · Reliance Retail',
    status: '4 tools built',
    points: [
      {
        label: 'AJIO Feed Verify',
        text: 'Vision-model (Gemma) banner QA that checks brands, offer and audience against the landing page. About 9x faster per banner after tuning; approved and handed over to the validation team.',
      },
      {
        label: 'Offline Banner Validator',
        text: 'Fully local OCR, logo matching and face-attribute models. About 13x faster, trading off some accuracy; written-brand detection improved from 36 to 70 of 86 banners.',
      },
      {
        label: 'Planning Tool',
        text: 'Call-out and link correction across 95,051 bookings, 83.6% passing with no issues; the link predictor matched 86% of booked links exactly.',
      },
      {
        label: 'Content Tool',
        text: 'Playwright automation for alt-text entry into shared workbooks; 326 of 326 cells correct on a test copy.',
      },
    ],
    stack: ['Gemma', 'RapidOCR', 'OpenCV', 'ONNX', 'Playwright', 'Python'],
  },
  {
    date: '2026',
    kind: 'Project',
    title: 'Long-Context Token Gater',
    org: 'LLM optimisation',
    points: [
      {
        text: 'A modular system for how LLMs process long-form data: gating modules using hybrid, joint-entropy and quantum-based logic, plus scripts for mass query execution and synthetic QA generation.',
      },
    ],
  },
  {
    date: 'Feb 2026',
    kind: 'Role',
    title: 'Founded the Drone Club',
    org: 'SJCET Palai',
    status: 'Founder',
    points: [
      {
        text: "Established the college's first drone club. Organised workshops, competitions and hands-on drone development sessions to build student expertise in autonomous systems.",
      },
    ],
  },
  {
    date: 'Jan 2026',
    kind: 'Competition',
    title: 'SAEISS ADDC 2025–26 · 4th edition',
    org: 'SAEIndia Southern Section · Autonomous Drone Development Challenge',
    status: 'AIR 20',
    points: [
      {
        text: 'Developed the QR detection algorithm and automated payload drop mechanism for a fully autonomous drone, flown live in competition with team Hoverlords.',
      },
    ],
    certificate: '/certificates/addc-2025-26.jpg',
  },
  {
    date: '2025',
    kind: 'Competition',
    title: 'NIDAR 2025 · Software Head',
    org: 'Drone Federation India · MeitY, Govt. of India',
    status: 'AIR 12',
    points: [
      {
        text: 'Headed the software division building an autonomous drone for precision agriculture, optimising payload drop mechanisms and custom imaging workflows for crop monitoring. Flew in the PR1/PR2 final mission.',
      },
      { label: 'Sub-ranks', text: 'Design Review AIR 5 · Business Plan AIR 8 · Ignite Prize AIR 13.' },
    ],
    certificate: '/certificates/nidar-2025.jpg',
  },
  {
    date: '2025',
    kind: 'Project',
    title: 'AI-Driven Pandemic Simulation',
    org: 'GAMA Platform · Semester 6',
    points: [
      {
        text: 'SEIDR and multi-fidelity physics-informed neural networks in GAML to simulate disease spread under different interventions, with agent decision rules, physics-based constraints and comparative policy analytics.',
      },
    ],
  },
  {
    date: 'Apr 2025',
    kind: 'Competition',
    title: 'SAEISS ADDC 2024–25 · 3rd edition',
    org: 'SAEIndia Southern Section · Autonomous Drone Development Challenge',
    status: '17th national',
    points: [{ text: 'Placed 17th nationally and 2nd in Kerala with team Hoverlords, at KCG College of Technology, Chennai.' }],
    certificate: '/certificates/addc-2024-25.jpg',
  },
  {
    date: 'Feb 2025',
    kind: 'Training',
    title: 'Allied Technologies for UAS/Drone',
    org: 'NIELIT Calicut · MeitY, Govt. of India',
    status: 'Completed',
    points: [
      {
        text: 'One-week boot camp under the MeitY project on capacity building in unmanned aircraft systems, run with IEEE Kerala Section, IEEE RAS Kerala Chapter, KKEM and Kerala Startup Mission.',
      },
    ],
    certificate: '/certificates/nielit-uas-bootcamp-2025.jpg',
  },
  {
    date: 'Dec 2024',
    kind: 'Competition',
    title: 'Astra 2024 · Secret Syntax',
    org: 'Sacred Heart College, Thevara',
    status: '1st',
    points: [{ text: 'Wrote and debugged code without looking at the screen. Prize INR 4,000.' }],
    certificate: '/certificates/astra-2024.jpg',
  },
  {
    date: 'Aug 2024',
    kind: 'Competition',
    title: 'Vitals 24 · Team Lead',
    org: 'IEEE Sahrdaya SB · 24-hour national hackathon',
    status: '1st of 700+',
    points: [
      {
        text: 'Led a multidisciplinary team to build Bromance, an ADHD-focused study app, beating 700+ teams for the USD 500 prize.',
      },
      {
        label: 'Build',
        text: 'OpenDyslexic typography so letters do not appear to flip or rotate; active querying in place of passive reading; one Flutter UI across Android, iOS, web and desktop.',
      },
    ],
    stack: ['Flutter'],
    certificate: '/certificates/vitals-24.jpg',
  },
  {
    date: 'Aug 2024',
    kind: 'Competition',
    title: 'Business Plan Presentation · Spectra 3.0',
    org: 'SAEINDIA Collegiate Club, SJCET Palai',
    status: '1st of 10+',
    points: [{ text: 'Startup plan with cost analysis, market strategy and prototype validation.' }],
  },
  {
    date: 'Feb 2024',
    kind: 'Competition',
    title: 'Blitzkrieg 2024 · Hackathon',
    org: 'Sacred Heart College, Thevara',
    status: '1st',
    points: [{ text: '4 timed algorithmic challenges in 3 hours, ahead of 10+ teams. Prize INR 8,000.' }],
    certificate: '/certificates/blitzkrieg-2024.jpg',
  },
  {
    date: 'Nov 2023',
    kind: 'Competition',
    title: 'Codezilla',
    org: 'ADSA, SJCET Palai',
    status: '2nd',
    points: [{ text: 'Timed coding challenges focused on optimisation and logic.' }],
    certificate: '/certificates/codezilla-2023.jpg',
  },
];

export const SPECS: { label: string; value: string }[] = [
  { label: 'Software & data', value: 'Python · PyTorch · OpenCV · ONNX · Pandas · NumPy · SQL · R · Playwright · GAMA · Matplotlib · Git · Jupyter' },
  { label: 'AI tools', value: 'Claude Code · Jev (TypeSafe AI) · Gemma' },
  { label: 'Flight hardware', value: 'Pixhawk · NVIDIA Jetson Orin Nano · Raspberry Pi 4 · ESP32 · Arduino UNO · GNSS modules · Siyi A8 Mini · Skydroid T12 · LoRa HAT · UART / I2C / SPI' },
  { label: 'Education', value: "B.Tech, Artificial Intelligence & Data Science, 2022–2026 · St. Joseph's College of Engineering and Technology, Palai · CGPA 7.71" },
  { label: 'Coursework', value: 'Machine Learning · Big Data Analytics · Robotics · Algorithm Analysis · Statistical Modelling' },
  { label: 'Languages', value: 'English · Malayalam · Arabic' },
];

export const CONTACT = {
  email: 'aaronjohns2004@gmail.com',
  phone: '+91 87140 13438',
  phoneHref: 'tel:+918714013438',
  github: 'https://github.com/Aaron-Johns',
  linkedin: 'https://www.linkedin.com/in/aaron-johns-a2891a299/',
  resume: '/resume.pdf',
};
