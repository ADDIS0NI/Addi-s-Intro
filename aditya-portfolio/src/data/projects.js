export const projects = [
  {
    id: 'mdm',
    title: 'Master Data Management Hub',
    context: 'SAP BTP, at Solar Industries',
    summary:
      'One place to create customers and materials, catch duplicates before they reach S/4HANA, and send every request through approval.',
    points: [
      'Duplicate-detection microservice using trigram similarity and dynamic programming, scanning 120,000+ records in one run.',
      'Dynamic approval flows for every request raised.',
      'In-app AI chatbot and AI-driven dashboards.',
      'SAP CAP microservices with SAP IAS sign-in and AI-driven user management.',
      'Live in DEV, QAS and PRD, launched from SAP Build Work Zone.',
    ],
    stack: ['SAPUI5', 'SAP CAP', 'CDS', 'SAP IAS', 'Build Work Zone', 'GSAP', 'Cloud Foundry'],
    visual: 'mdm',
    link: '',
  },
  {
    id: 'van',
    title: 'Sales Cockpit: Van Operations',
    context: 'SAP BTP and S/4HANA, at Solar Industries',
    summary:
      'Two modules that take vehicle operations off paper. Management reviews, validates and downloads documents, and outside partners sign in securely.',
    points: [
      'Approval workflow to review, validate and download documents through SAP DMS.',
      'Third-party users sign in through SAP IAS with role-based access.',
      'SAPUI5 and Fiori frontend on OData services built with RAP in S/4HANA On-Premise.',
      'Validations, status tracking and real-time updates that cut manual processing time.',
    ],
    stack: ['SAPUI5', 'Fiori', 'RAP', 'ABAP', 'OData', 'SAP DMS', 'SAP IAS'],
    visual: 'van',
    link: '',
  },
  {
    id: 'drive',
    title: 'DriveConnect',
    context: 'Personal project',
    summary: 'A Google Drive workspace with real-time chat built in.',
    points: [
      'Full Google OAuth 2.0 flow with persistent sessions and secure token handling.',
      'Upload, download and browse Drive files through the Google Drive API.',
      'Real-time chat on Django Channels and WebSockets, with history and threads.',
      'Deployed on Render with PostgreSQL.',
    ],
    stack: ['Django', 'Django Channels', 'WebSockets', 'OAuth 2.0', 'Google Drive API', 'PostgreSQL'],
    visual: 'drive',
    // Paste the live DriveConnect URL here to show a "Visit the live app" link.
    link: '',
  },
  {
    id: 'mail',
    title: 'MailStream',
    context: 'Personal project',
    summary: 'A single-page email client. Send, receive, reply and archive without a page reload.',
    points: [
      'RESTful endpoints (GET, POST, PUT) for reading, sending and updating mail across inbox, sent and archive.',
      'Mailbox switching and compose in place with JavaScript and Bootstrap modals.',
      "User-specific mail access secured with Django's authentication system.",
      'Messages stored in SQLite.',
    ],
    stack: ['Django', 'JavaScript', 'REST API', 'Bootstrap', 'SQLite'],
    visual: 'mail',
    link: '',
  },
];
