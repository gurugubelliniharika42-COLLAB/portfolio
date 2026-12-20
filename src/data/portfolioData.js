export const PROFILE = {
  name: 'Niharika Gurugubelli',
  fullName: 'Gurugubelli Niharika',
  role: 'Full-Stack Developer & Web Designer',
  location: 'Srikakulam, Andhra Pradesh',
  phone: '+91 9392439536',
  phoneHref: 'tel:+919392439536',
  email: 'niharikagurugubelli86@gmail.com',
  emailHref: 'mailto:niharikagurugubelli86@gmail.com',
  linkedin: 'https://www.linkedin.com/in/niharika-gurugubelli',
  linkedinLabel: 'linkedin.com/in/niharika-gurugubelli',
  github: 'https://github.com/gurugubelliniharika42-COLLAB',
  githubLabel: 'github.com/gurugubelliniharika42-COLLAB',
  vetnetUrl: 'https://vetnet-app.vercel.app/',
  resumeUrl: '/Niharika_Gurugubelli_Resume.pdf',
  portraitUrl: '/portrait.png',
  headline: 'I build web software that solves ordinary, overlooked problems.',
  introLead:
    "I'm Niharika, a final-year BCA student in Srikakulam. I spend most of my time designing interfaces and writing full-stack web apps from scratch—starting from how someone actually uses a tool on a slow phone, all the way down to the database and deployment.",
  introSecond:
    'My main project is VetNet, a study platform for veterinary students that grew from three plain files into a full-stack Node.js, Express, and PostgreSQL app running in production today.',
};

export const VETNET_ARCH_NODES = [
  {
    id: 'pwa-client',
    label: 'Student & Admin Browser / PWA',
    short: 'Client PWA',
    layer: 'Frontend · HTML, CSS, Vanilla JS',
    color: '#34a873',
    tech: ['HTML5 & CSS3', 'Vanilla JS', 'Service Worker (sw.js)', 'PDF.js Viewer'],
    summary:
      'I skipped heavy frontend frameworks on purpose so pages open quickly on budget phones and keep working inside clinics with weak signal.',
    details: [
      'Service Worker caches core screens, anatomical diagrams, and previously opened PDFs offline',
      'Online-only actions (login, OTP, feedback, admin) bypass cache so nothing fails silently',
      'In-app PDF.js canvas viewer handles zoom and pagination reliably across Android and iOS',
    ],
  },
  {
    id: 'express-edge',
    label: 'Vercel Edge & Express Server',
    short: 'Express API',
    layer: 'Backend · Node.js 20 & Express 4',
    color: '#d4a373',
    tech: ['Node.js (>=20)', 'Express 4', 'Helmet & Rate Limit', 'HttpOnly JWT', 'Express SSR'],
    summary:
      'One Express app (api/index.js) serves 35+ REST endpoints, on-demand PDF streams, private admin routes, and CDN-cached public study pages.',
    details: [
      '6-digit email OTPs generated with crypto.randomInt and stored as HMAC-SHA256 hashes',
      'Signed JWT sessions inside HttpOnly, SameSite=Lax cookies + salted bcrypt passwords',
      'vercel.json rewrites /server/*, /tests/*, and /.env* to Express so internal files return strict 404s',
    ],
  },
  {
    id: 'postgres-neon',
    label: 'PostgreSQL Database (Neon)',
    short: 'PostgreSQL',
    layer: 'Data · 12 Tables + PGlite Tests',
    color: '#5b8fb9',
    tech: ['Neon Postgres', 'pg driver', '12 Tables', 'JSONB Progress Sync', 'PGlite'],
    summary:
      'Holds student and admin accounts, scoped OTP challenges, cross-device progress JSONB, threaded feedback, and view telemetry.',
    details: [
      'Syncs completed topics, bookmarks, flashcard intervals, and weak-topic flags across phone and laptop',
      'Every admin endpoint checks both a valid session cookie and role = "admin" in Postgres',
      '9 integration tests run locally against in-process PGlite without touching live student data',
    ],
  },
  {
    id: 'pdfkit-engine',
    label: 'Server PDFKit Engine',
    short: 'PDFKit Engine',
    layer: 'Documents · PDFKit + svg-to-pdfkit',
    color: '#c97b63',
    tech: ['PDFKit', 'svg-to-pdfkit', 'Cover Pages', 'Vector Diagrams'],
    summary:
      'Builds individual topic PDFs and full chapter packets with cover pages on the server, avoiding inconsistent mobile browser PDF embeds.',
    details: [
      'Draws the VetNet logo, headings, takeaways, definitions, and vector diagrams cleanly',
      'Tracks anonymized page counts, file sizes, previews, and confirmed downloads in pdf_metadata',
      'Prompts students to confirm before downloading an attachment on mobile data',
    ],
  },
  {
    id: 'messaging-bridge',
    label: 'Email OTP, Web Push & Sheets',
    short: 'OTP & Sheets',
    layer: 'Messaging · Nodemailer, VAPID, Apps Script',
    color: '#9b87b5',
    tech: ['Nodemailer (SMTP)', 'web-push (VAPID)', 'Google Sheets Bridge'],
    summary:
      'Handles domain-agnostic email verification, optional browser push alerts, and keeps the older Google Sheets feedback wall synced with Postgres.',
    details: [
      'Students can register with Gmail, Outlook, Yahoo, or college email addresses',
      'Feedback wall lets students hide or show their college name and strips private emails',
      'Admin replies trigger targeted feedback_reply alerts scoped only to that student',
    ],
  },
];

export const VETNET_TABS = [
  {
    id: 'story',
    label: 'Origin',
    heading: 'How VetNet started',
    paragraphs: [
      "I don't come from a veterinary background. A veterinary student I know told me how frustrating it was to chase notes, diagrams, and exam prep across scattered folders while rotating through clinics with unreliable internet.",
      'I started by putting together a clean static study site with HTML, CSS, and JavaScript. Once students began using it, I built a full Node.js, Express, and PostgreSQL backend around it so they could verify their email, sync progress across devices, and download structured PDFs.',
    ],
    facts: [
      '18 subjects, 162 chapters, 741 study topics, and 2,043 glossary terms',
      'Practice MCQs, timed mock exams, spaced-repetition flashcards, and a clinical case template',
      'Works offline as an installable PWA when clinic signal drops',
    ],
  },
  {
    id: 'stack',
    label: 'Backend & SEO',
    heading: 'Keeping the frontend light and the backend strict',
    paragraphs: [
      'I kept the browser side framework-free so it stays quick on low-end phones. On the server, one Express app handles 35+ API and SSR routes, a 12-table PostgreSQL schema on Neon, and a private Admin Analytics Dashboard (/admin.html) with weekly graphs and CSV export.',
      'Because the main student app sits behind a login gate with hash routing, Google could not index individual topics. I added a zero-database Express SSR layer (/study/*) with JSON-LD tags and a 762-URL sitemap verified in Google Search Console.',
    ],
    facts: [
      '12 PostgreSQL tables covering auth, OTPs, JSONB progress, feedback, push keys, and telemetry',
      '762 public URLs discovered in Google Search Console without exposing /admin.html or /api/*',
      '9/9 integration tests written with node --test and @electric-sql/pglite',
    ],
  },
  {
    id: 'security',
    label: 'Security & PDFs',
    heading: 'Server-side auth and predictable PDFs',
    paragraphs: [
      'Every security check lives on the server. Signup, passwordless login, and password resets issue 6-digit OTPs via crypto.randomInt, hashed with HMAC-SHA256 before saving—raw codes are never logged or sent back to the client. Sessions use HttpOnly, SameSite=Lax JWT cookies.',
      'Native browser PDF viewers break differently across iOS Safari, Android WebViews, and desktop browsers. Generating PDFs on the server with PDFKit and rendering them inside an in-app PDF.js canvas solved that across every device I tested.',
    ],
    facts: [
      '5-minute OTP expiry, 60-second resend cooldown, 5-attempt lockout, single-use invalidation',
      'Public admin signup is disabled; admin access requires both a valid cookie and DB role check',
      'Students choose explicitly whether to display their college name on the feedback wall',
    ],
  },
  {
    id: 'bugs',
    label: 'Hard Bugs',
    heading: 'A few deployment bugs I had to debug',
    paragraphs: [
      'While hardening Vercel routes, I found that returning status 404 without a destination still let static fallback serve files under /server/*. Rewriting blocked paths directly to /api/index.js forced Express middleware to intercept them and return clean 404s with zero leaked bytes.',
      'I also wrote concurrency tests simulating simultaneous signups, logins, and parallel PDF builds against PGlite so connection pooling and single-use OTP checks hold up under load.',
    ],
    facts: [
      'Zero leaked internal files across /server/*, /tests/*, /.env*, and config files',
      'Bridged legacy Google Apps Script feedback with Postgres without duplicating entries',
      'Verified multi-page PDF structure, vector diagrams, and 404 error handling automatically',
    ],
  },
];

export const OTHER_PROJECTS = [
  {
    title: 'Student Task Management System',
    tag: 'Team Project',
    description:
      'A straightforward academic planner built with classmates so students can add, edit, and remove tasks, set reminders, and separate pending work from finished items.',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Git & GitHub'],
  },
  {
    title: 'Student Login System',
    tag: 'Team Project',
    description:
      'Responsive login interface where I handled the layout and client-side JavaScript validation before submission, collaborating with teammates through Git branches.',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Form Validation'],
  },
];

export const ABOUT_INFO = {
  paragraphs: [
    "I'm studying Bachelor of Computer Applications (BCA) at Kakinada Aditya Women's Degree College in Srikakulam (graduating 2027, 7.8 CGPA across the first three semesters).",
    'Building VetNet taught me that good software rarely starts with code—it starts by sitting down with someone who has an annoying problem and understanding what actually gets in their way. The same held true during my 45-day internship at Ad Hoc and while leading a team at the TrashTech Hackathon.',
    "When I'm away from my laptop, I listen to music and play badminton.",
  ],
  details: [
    { label: 'Degree', value: 'BCA (2024 – 2027) · 7.8 CGPA' },
    { label: 'Based in', value: 'Srikakulam, Andhra Pradesh' },
    { label: 'Looking for', value: 'Full-Stack or Web Developer role' },
    { label: 'Languages', value: 'English, Telugu' },
  ],
};

export const SKILLS = [
  {
    group: 'Languages',
    items: ['JavaScript', 'Java', 'Python', 'C', 'SQL'],
  },
  {
    group: 'Frontend & Web',
    items: ['HTML5', 'CSS3', 'Responsive Design', 'React', 'Three.js', 'PWA / Service Workers', 'PDF.js'],
  },
  {
    group: 'Backend & Data',
    items: ['Node.js', 'Express.js', 'REST APIs', 'Express SSR', 'PostgreSQL (Neon)', 'MongoDB'],
  },
  {
    group: 'Security & Tools',
    items: ['HttpOnly JWT', 'bcryptjs & HMAC-SHA256', 'PDFKit & Nodemailer', 'Git & GitHub', 'Vercel', 'Figma'],
  },
];

export const EXPERIENCE = [
  {
    period: '2026 · 45 Days',
    title: 'Full-Stack Development Intern',
    org: 'Ad Hoc',
    summary:
      'Completed structured full-stack training, delivered two team web projects alongside VetNet as my individual build, and presented everything in an on-campus project viva.',
    points: [
      'Practised HTML, CSS, JavaScript, MongoDB, and Git/GitHub workflows across team and solo repos',
      'Focused on root-cause debugging and shaping features around user feedback',
    ],
  },
  {
    period: 'Hackathons · 3 Certificates',
    title: 'Team Leader — TrashTech & Tech Hackathons',
    org: 'Web Design · Figma UI/UX · Cyber Security',
    summary:
      'Led my team at the TrashTech Hackathon to present an AI-assisted waste segregation concept (wet, dry, and hospital waste) using a slide deck, physical cardboard prototype, and chart.',
    points: [
      'Coordinated tasks under tight time limits across three mentor-certified hackathons',
    ],
  },
];

export const CERTIFICATIONS = [
  { issuer: 'Ulearn', title: 'Artificial Intelligence & Machine Learning (101-Day Program)' },
  { issuer: 'Coursera (IBM)', title: 'Cybersecurity Architecture' },
  { issuer: 'IBM', title: 'SQL and Databases' },
  { issuer: 'Microsoft × LinkedIn', title: 'Generative AI' },
  { issuer: 'AWS', title: 'Prompt Engineering' },
  { issuer: 'Cisco', title: 'Python Essentials' },
  { issuer: 'Cisco', title: 'C Essentials' },
  { issuer: 'Siemens', title: 'Operations Engineering' },
  { issuer: 'Pearson Mepro', title: 'English Fluency Certification' },
];

export const EDUCATION = [
  {
    period: '2024 – 2027',
    degree: 'Bachelor of Computer Applications (BCA)',
    school: "Kakinada Aditya Women's Degree College, Srikakulam",
    score: 'CGPA 7.8 (first 3 semesters)',
  },
  {
    period: '2022 – 2024',
    degree: 'Intermediate (BiPC)',
    school: 'Chakradhar Junior College, Srikakulam',
    score: '68%',
  },
  {
    period: '2022',
    degree: 'SSC',
    school: 'Sri Chaitanya Techno School, Srikakulam',
    score: '92%',
  },
];
