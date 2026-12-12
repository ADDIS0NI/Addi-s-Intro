// Everything personal lives here. Edit this file to update the site.
// Leave a link as '' and its button is hidden automatically.

export const profile = {
  name: 'Aditya Soni',
  first: 'Aditya',
  last: 'Soni',
  role: 'SAP BTP Extension Developer',
  company: 'Solar Industries India Ltd',
  email: 'adityasoni0950@gmail.com',
  phoneLabel: '+91 62638 33744',
  phoneHref: 'tel:+916263833744',
  // Shown in the nav. Set to '' to hide it.
  availability: 'Open to SAP BTP and full-stack roles',
  links: {
    github: '', // e.g. 'https://github.com/your-username'
    linkedin: '', // e.g. 'https://www.linkedin.com/in/your-profile'
    resume: '', // put resume.pdf in /public and set this to '/resume.pdf'
  },
};

export const intro =
  'I build SAP BTP apps that create, check and approve master data in SAP S/4HANA, and the AI dashboards and chatbot that sit on top of it.';

export const manifesto =
  "I build the apps a business runs on. Since July 2025 I've been working on Solar Industries' greenfield SAP S/4HANA rollout, building SAP BTP apps that create customers and materials, catch duplicates before they're saved, route approvals, digitize material inspections and run van operations. On top of that data sit AI dashboards and a chatbot that people can simply ask.";

export const manifestoAside =
  'Before SAP, I built backend services in Golang and Python at Panasonic, and full-stack web apps with Django, Node.js and React.';

// The hero's live record card.
export const recordFields = [
  { k: 'Name', v: 'Aditya Soni' },
  { k: 'Role', v: 'SAP BTP Extension Developer' },
  { k: 'Company', v: 'Solar Industries India Ltd' },
  { k: 'Since', v: 'July 2025' },
  { k: 'Stack', v: 'SAPUI5, CAP, ABAP/RAP, S/4HANA' },
  { k: 'Education', v: 'B.Tech CSD, MITS Gwalior' },
];

export const ledger = [
  { label: 'Records the duplicate check scans in a single run', value: 120000, suffix: '+' },
  { label: 'Landscapes the MDM Hub is live in: DEV, QAS and PRD', value: 3 },
  { label: 'SAP BTP systems shipped at Solar Industries', value: 2 },
  { label: 'Score in the Naukri Young Turks aptitude and coding round', value: 94.62, decimals: 2, suffix: '%' },
  { label: 'Rank at the Kavach cyber security hackathon, college round', value: 3, suffix: 'rd' },
];

export const marqueeItems = [
  'SAPUI5',
  'SAP CAP',
  'ABAP RAP',
  'S/4HANA',
  'OData',
  'CDS',
  'Build Work Zone',
  'SAP IAS',
  'SAP DMS',
  'Node.js',
  'React',
  'Python',
  'Django',
  'Golang',
  'GSAP',
];

export const architectureSteps = [
  {
    title: 'You sign in once',
    text: 'SAP IAS handles sign-in, including for third-party users, and SAP Build Work Zone is the launchpad every app opens from.',
  },
  {
    title: 'The app captures the request',
    text: 'A SAPUI5 app, built MVC with Fiori design, collects a new customer, material or inspection.',
  },
  {
    title: 'CAP checks it before anything is saved',
    text: 'A SAP CAP service validates the data, runs the duplicate check across 120,000+ records and routes the request for approval.',
  },
  {
    title: 'S/4HANA gets clean data',
    text: 'Approved requests post to S/4HANA On-Premise through OData services built with RAP and ABAP.',
  },
  {
    title: 'People see what changed',
    text: 'AI dashboards and a chatbot let users ask about that data in plain language, without waiting for a report.',
  },
];

export const journey = [
  {
    when: 'Jul 2025 to now',
    title: 'SAP BTP Extension Developer',
    org: 'Solar Industries India Ltd',
    points: [
      'Building SAP BTP apps that automate business processes in SAP S/4HANA On-Premise during a greenfield implementation.',
      'Shipped the Master Data Management Hub and the Sales Cockpit Van Operations modules.',
      'Delivered AI-driven dashboards and an AI chatbot that answers questions about S/4HANA data.',
    ],
  },
  {
    when: 'Jul 2024 to Sep 2024',
    title: 'Software Engineering Intern',
    org: 'Panasonic India',
    points: [
      'Built the API-driven Pana-Fitbit app with Golang and Python backends and MongoDB storage.',
      'Implemented OAuth 2.0 sign-in, token management and faster data retrieval.',
    ],
  },
  {
    when: '2021 to 2025',
    title: 'B.Tech, Computer Science and Design',
    org: 'Madhav Institute of Technology and Science, Gwalior',
    points: ['Graduated with a CGPA of 7.55.', 'Secretary of the Code-War Club, running treasure hunts, workshops and seminars.'],
  },
];

export const recognition = [
  { what: 'Merit certificate, All India Naukri Young Turks', detail: '94.62% in the aptitude and coding round' },
  { what: '3rd rank, Kavach cyber security hackathon', detail: 'College-level round' },
  { what: 'Smart India Hackathon', detail: 'Competed in the college-level round' },
  { what: 'Fundraising volunteer, Make a Difference', detail: 'Raised funds to support children' },
  { what: 'Problem solving', detail: 'Data structures and algorithms on InterviewBit and Coding Ninjas' },
];
