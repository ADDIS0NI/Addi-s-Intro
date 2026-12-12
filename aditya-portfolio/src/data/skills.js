// Columns of the skills matrix: where each skill was actually used.
export const skillColumns = [
  { id: 'mdm', label: 'MDM Hub' },
  { id: 'van', label: 'Sales Cockpit' },
  { id: 'pana', label: 'Pana-Fitbit' },
  { id: 'drive', label: 'DriveConnect' },
  { id: 'mail', label: 'MailStream' },
  { id: 'site', label: 'This site' },
];

// `used` lists the column ids above. Check these against your own memory of each
// project and adjust before you publish.
export const skillGroups = [
  {
    group: 'SAP',
    skills: [
      { name: 'SAP BTP, Cloud Foundry', used: ['mdm', 'van'] },
      { name: 'SAPUI5 / Fiori', used: ['mdm', 'van'] },
      { name: 'SAP CAP (CAPM)', used: ['mdm'] },
      { name: 'CDS', used: ['mdm', 'van'] },
      { name: 'OData services', used: ['mdm', 'van'] },
      { name: 'RAP', used: ['van'] },
      { name: 'ABAP', used: ['van'] },
      { name: 'SAP S/4HANA On-Premise', used: ['mdm', 'van'] },
      { name: 'SAP Build Work Zone', used: ['mdm'] },
      { name: 'SAP IAS', used: ['mdm', 'van'] },
      { name: 'SAP DMS', used: ['van'] },
    ],
  },
  {
    group: 'AI and architecture',
    skills: [
      { name: 'AI chatbot', used: ['mdm'] },
      { name: 'AI dashboards', used: ['mdm'] },
      { name: 'Microservices', used: ['mdm'] },
      { name: 'Trigram matching, dynamic programming', used: ['mdm'] },
      { name: 'REST APIs', used: ['pana', 'mail'] },
      { name: 'OAuth 2.0', used: ['pana', 'drive'] },
      { name: 'WebSockets', used: ['drive'] },
    ],
  },
  {
    group: 'Languages and frameworks',
    skills: [
      { name: 'JavaScript', used: ['mdm', 'van', 'drive', 'mail', 'site'] },
      { name: 'Python', used: ['pana', 'drive', 'mail'] },
      { name: 'Golang', used: ['pana'] },
      { name: 'Node.js', used: ['mdm'] },
      { name: 'React', used: ['site'] },
      { name: 'Django, Django Channels', used: ['drive', 'mail'] },
      { name: 'GSAP', used: ['mdm', 'site'] },
      { name: 'HTML, CSS', used: ['mdm', 'van', 'drive', 'mail', 'site'] },
      { name: 'Bootstrap', used: ['mail'] },
    ],
  },
  {
    group: 'Data',
    skills: [
      { name: 'MongoDB', used: ['pana'] },
      { name: 'PostgreSQL', used: ['drive'] },
      { name: 'SQLite', used: ['mail'] },
    ],
  },
];

// Skills with no single project to point at.
export const alsoSkills = ['GitLab', 'Object-oriented programming in Python', 'Claude AI', 'Data structures and algorithms'];

// Tokens for the throwable pile: every skill, short names.
export const pileTokens = [
  'SAPUI5', 'SAP CAP', 'S/4HANA', 'ABAP', 'RAP', 'OData', 'CDS', 'SAP BTP', 'Build Work Zone', 'SAP IAS',
  'SAP DMS', 'Fiori', 'Cloud Foundry', 'AI chatbot', 'AI dashboards', 'Microservices', 'Trigram + DP',
  'React', 'Node.js', 'JavaScript', 'Python', 'Golang', 'Django', 'WebSockets', 'OAuth 2.0', 'REST APIs',
  'GSAP', 'MongoDB', 'PostgreSQL', 'SQLite', 'GitLab', 'Claude AI', 'HTML', 'CSS',
];

// Tokens shown bigger in the pile, because they're the core of the day job.
export const pileCore = ['SAPUI5', 'SAP CAP', 'S/4HANA', 'ABAP', 'RAP', 'SAP BTP', 'React'];
