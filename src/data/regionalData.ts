import {
  CaseStudy,
  Certification,
  RegionalProfile,
  RegionCode,
  SkillGroup,
} from '../types';

export const SHARED_CERTIFICATIONS: Certification[] = [
  {
    code: 'PL-600',
    name: 'Power Platform Solution Architect Expert',
    category: 'Architect',
    focus: 'Enterprise topologies, Dataverse modeling, ALM governance, and system integration.',
  },
  {
    code: 'PL-400',
    name: 'Power Platform Developer Associate',
    category: 'Developer',
    focus: 'Custom Power Fx logic, PCF components, Dataverse APIs, and Azure webhook integrations.',
  },
  {
    code: 'AZ-204',
    name: 'Developing Solutions for Microsoft Azure',
    category: 'Cloud',
    focus: 'Azure Functions, Logic Apps, storage pipelines, cloud security, and API integration.',
  },
  {
    code: 'AI-900',
    name: 'Microsoft Azure AI Fundamentals',
    category: 'AI',
    focus: 'Document extraction, Azure AI Foundry workflows, NLP evaluation, and responsible AI.',
  },
  {
    code: 'SC-900',
    name: 'Security, Compliance, and Identity Fundamentals',
    category: 'Fundamentals',
    focus: 'Microsoft Entra ID, DLP policy boundaries, role-based access, and tenant governance.',
  },
  {
    code: 'PL-900',
    name: 'Microsoft Power Platform Fundamentals',
    category: 'Fundamentals',
    focus: 'Power Apps, Power Automate, Power BI, Power Pages, and Copilot Studio foundations.',
  },
  {
    code: 'AZ-900',
    name: 'Microsoft Azure Fundamentals',
    category: 'Fundamentals',
    focus: 'Azure cloud architecture, cost governance, compute scaling, and networking basics.',
  },
  {
    code: 'MS-900',
    name: 'Microsoft 365 Fundamentals',
    category: 'Fundamentals',
    focus: 'SharePoint Online administration, M365 security posture, and enterprise collaboration.',
  },
];

export const SHARED_SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Power Platform & Applied AI',
    description: 'End-to-end enterprise apps, automation, governance, and embedded AI workflows.',
    items: [
      'Power Apps (Canvas & Model-driven)',
      'Power Automate (Cloud & HTTP Webhooks)',
      'Power Automate Desktop (RPA)',
      'Microsoft Dataverse',
      'Power BI & Semantic Modeling',
      'Power Fx',
      'Power Pages',
      'Microsoft Copilot Studio',
      'AI Builder',
      'Azure AI Foundry (Content Understanding)',
    ],
  },
  {
    category: 'Cloud, Data & Integration',
    description: 'High-throughput batch ETL, warehouse SQL write-backs, and FinOps capacity scaling.',
    items: [
      'Azure Databricks (SQL & Delta)',
      'Azure SQL Database (T-SQL)',
      'Azure Functions',
      'Azure Logic Apps',
      'Microsoft Fabric & KQL Alerts',
      'REST APIs & Microsoft Graph',
      'FAISS Vector Search & RAG',
      'Power BI REST API Refresh Automation',
    ],
  },
  {
    category: 'SharePoint, Migration & Governance',
    description: 'Large-scale tenant consolidation, DLP enforcement, and Dev/Test/Prod ALM.',
    items: [
      'SharePoint Online',
      'SPFx & PnP Framework',
      'ShareGate & PowerShell Migrations',
      'Nintex & InfoPath Modernization',
      'Power Platform CoE & DLP Policies',
      'Managed Solutions & ALM Pipelines',
    ],
  },
  {
    category: 'Languages & Delivery Tooling',
    description: 'Production scripting, backend APIs, web components, and sprint ownership.',
    items: [
      'SQL (T-SQL, Databricks SQL)',
      'C#',
      'Python (Flask, Pandas, scikit-learn)',
      'TypeScript & JavaScript (React)',
      'PowerShell',
      'HTML / CSS / XML',
      'Git, Jira, Confluence, VS Code',
    ],
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'vital-signs-clinical-platform',
    domain: 'Healthcare',
    domainLabel: 'Life Sciences · Clinical Analytics',
    title: 'Vital Signs Review & Embedded Clinical AI Platform',
    organization: 'KPI Partners',
    role: 'Data Analyst II (Power Platform & AI)',
    period: 'Nov 2025 – Present',
    summary:
      'Unified clinical vitals review by embedding a bulk-edit Canvas App inside Power BI and pairing Azure Databricks with an AI Builder anomaly pipeline.',
    metrics: [
      { value: '60%', label: 'Faster clinical data evaluation' },
      { value: '1,000+', label: 'Delegation limit bypassed' },
      { value: '0', label: 'Orphaned SQL records allowed' },
    ],
    problem:
      'Scientific and Medical Reviewers had to cross-check patient vitals across separate tools, hit Power Apps’ 1,000-record delegation ceiling during bulk updates, and wait on manual dataset refreshes.',
    solution: [
      'Built the Vital Signs Review semantic model and custom visuals in Power BI with an embedded Power Apps Canvas interface for inline reviewer sign-off.',
      'Engineered bulk editing with Dataverse/SQL Patch and ClearCollect, offloading dataset refreshes to Power Automate HTTP webhooks with retry polling on HTTP 429 throttling.',
      'Connected Power Automate to Azure Databricks to pull new and changed visits, splitting absolute vitals from percentage-delta visits before running a custom AI Builder clinical reviewer prompt validated via ParseJson.',
    ],
    adr: {
      decision: 'Enforced strict update-only persistence (GetItems_V2 lookup followed by PatchItem_V2) and explicitly disabled record creation (PostItem_V2).',
      alternativesConsidered: 'Standard upsert logic that automatically inserts rows whenever a matching record_id is missing.',
      tradeoff:
        'We intentionally gave up auto-upsert convenience. In regulated clinical tables, an orphan row created by an upstream sync lag or ID mismatch is far riskier than rejecting an unverified write.',
    },
    stack: [
      'Power BI',
      'Power Apps (Canvas)',
      'Power Automate',
      'Azure Databricks',
      'AI Builder',
      'Azure SQL',
      'Power BI REST API',
    ],
    architectureFlowId: 'medical-review-orchestrator',
  },
  {
    id: 'ract-risk-and-fabric-scaling',
    domain: 'Cloud & Data',
    domainLabel: 'Enterprise Risk · Cloud FinOps',
    title: 'High-Throughput Risk Classification (RACT) & Dynamic Fabric Scaling',
    organization: 'KPI Partners',
    role: 'Data Analyst II (Power Platform & AI)',
    period: 'Nov 2025 – Present',
    summary:
      'Replaced slow row-by-row risk classification with a 20-thread chunked AI pipeline writing back via atomic Databricks SQL MERGE statements, paired with automated Fabric scaling.',
    metrics: [
      { value: '15+ hrs/wk', label: 'Manual risk assessment saved' },
      { value: '20 threads', label: 'Parallel chunked execution' },
      { value: 'On-demand', label: 'KQL-triggered Fabric scaling' },
    ],
    problem:
      'Classifying thousands of free-text business risk descriptions iteratively triggered Power Automate timeouts and database lock contention, while always-on Fabric capacity wasted idle cloud spend.',
    solution: [
      'Partitioned incoming Databricks query results into 100-item chunks using @chunk() and processed batches across 20 concurrent worker threads through AI Builder.',
      'Compacted classified outputs via Select and Join into an atomic Databricks SQL MERGE INTO statement (WHEN MATCHED THEN UPDATE) to eliminate per-row table locks.',
      'Wired KQL log alerts into Azure Logic Apps to scale Microsoft Fabric capacity up during active pipeline windows and pause idle compute automatically.',
    ],
    adr: {
      decision: 'Moved from connector-level row updates to batched SQL MERGE INTO value tables with 100-record chunks.',
      alternativesConsidered: 'Default sequential Apply-to-Each connector updates against Databricks/SQL.',
      tradeoff:
        'Constructing a SQL values matrix required stricter string escaping and schema validation in Power Automate, but cut runtime dramatically and removed database lock contention.',
    },
    stack: [
      'Power Automate',
      'AI Builder',
      'Azure Databricks SQL',
      'Microsoft Fabric',
      'KQL Alerts',
      'Azure Logic Apps',
    ],
    architectureFlowId: 'ract-batch-pipeline',
  },
  {
    id: 'ai-foundry-contract-audit',
    domain: 'Cloud & Data',
    domainLabel: 'Financial Compliance · Document AI',
    title: 'Automated Vendor Contract & Medical Invoice Auditing',
    organization: 'KPI Partners',
    role: 'Data Analyst II (Power Platform & AI)',
    period: '2026',
    summary:
      'Replaced a brittle custom Python parser with a supervised Azure AI Foundry Content Understanding analyzer to catch procedure pricing disparities automatically.',
    metrics: [
      { value: '95%+', label: 'Extraction confidence score' },
      { value: '50%', label: 'Faster audit turnaround' },
      { value: '70%', label: 'Processing cost reduction' },
    ],
    problem:
      'Auditors relied on a complex custom Python script to compare medical invoices against multi-page vendor contracts; minor vendor layout changes broke extraction and forced manual reconciliation.',
    solution: [
      'Curated and manually labeled a supervised ground-truth corpus of 20 vendor contracts and 50 paired medical invoices to establish a domain extraction taxonomy.',
      'Trained a custom Azure AI Foundry Content Understanding analyzer to capture billing terms, procedure codes, rate caps, and line items.',
      'Orchestrated automated cross-referencing through Power Automate to flag pricing discrepancies before payout approval.',
    ],
    adr: {
      decision: 'Invested upfront in training a custom domain-labeled Content Understanding analyzer instead of zero-shot LLM prompts or maintaining regex parsers.',
      alternativesConsidered: 'Expanding the existing Python regex/PDF extraction script or running uncalibrated zero-shot GPT prompts.',
      tradeoff:
        'Labeling 70 documents took dedicated upfront effort with domain stakeholders, but delivered consistent 95%+ confidence scores and eliminated ongoing parser breakage.',
    },
    stack: [
      'Azure AI Foundry',
      'Content Understanding',
      'Power Automate',
      'Custom Taxonomy Modeling',
    ],
    architectureFlowId: 'ai-foundry-audit-poc',
  },
  {
    id: 'laurier-student-lifecycle',
    domain: 'Higher Ed',
    domainLabel: 'Higher Education · Portals & Copilot',
    title: 'Student Self-Service Portal, Copilot Agents & Registrar Automation',
    organization: 'Wilfrid Laurier University',
    role: 'Power Platform Assistant (Co-op)',
    period: 'May 2025 – Aug 2025',
    summary:
      'Cut repetitive registrar workload by 48 hours/week and dropped recurring student queries by 83.5% using Power Pages, Copilot Studio, and Destiny One REST integrations.',
    metrics: [
      { value: '83.5%', label: 'Drop in recurrent student queries' },
      { value: '48 hrs/wk', label: 'Staff hours saved (32 + 16)' },
      { value: '27,000', label: 'Learners transitioned to Destiny One' },
    ],
    problem:
      'Registrar teams manually generated course certificates, emailed incomplete student profiles, and handled high volumes of repetitive FAQ and tax inquiries during a 27,000-user platform transition.',
    solution: [
      'Built an authenticated Power Pages Student Dashboard and a Live Course Catalog connecting Power Pages Cloud Flow API → Power Automate HTTP connectors → Destiny One REST API → Dataverse.',
      'Deployed Microsoft Copilot Studio agents grounded on a private institutional knowledge base alongside updated FAQ and tax documentation.',
      'Automated webhook-triggered certificate delivery (saving 16 hrs/wk) and recurring REST API profile-completion notifications (saving 32 hrs/wk), plus internal Canvas & Model-driven ticket apps used daily by 6 staff members.',
    ],
    adr: {
      decision: 'Routed Power Pages Live Course Catalog lookups through a server-side Power Automate mediation layer into Dataverse rather than direct browser API calls.',
      alternativesConsidered: 'Calling Destiny One REST endpoints directly from client-side portal scripts.',
      tradeoff:
        'Added a small orchestration hop, but kept API credentials fully server-side, enforced university CoE security compliance, and normalized payloads cleanly in Dataverse.',
    },
    stack: [
      'Power Pages',
      'Copilot Studio',
      'Power Automate',
      'Dataverse',
      'Power Apps',
      'Destiny One REST API',
      'CoE Governance',
    ],
  },
  {
    id: 'accenture-banking-migration-rpa',
    domain: 'Enterprise Migration',
    domainLabel: 'Banking & Enterprise · Migration & RPA',
    title: 'Cross-Tenant SharePoint Modernization, 500+ Workflows & RPA QA',
    organization: 'Accenture Solutions',
    role: 'Packaged App Development Analyst',
    period: 'Aug 2021 – Aug 2024',
    summary:
      'Modernized 500+ Nintex/SharePoint Designer workflows and deprecated InfoPath forms for European banking and North American clients, backed by an autonomous RPA testing bot.',
    metrics: [
      { value: '500+', label: 'Legacy workflows migrated' },
      { value: '1,000s', label: 'SharePoint sites auto-tested' },
      { value: '13 leads', label: 'Managers tracking Power BI telemetry' },
    ],
    problem:
      'Cross-tenant SharePoint migrations left thousands of sites needing post-cutover UI verification, while legacy InfoPath forms and Nintex workflows carried compliance and maintenance risk.',
    solution: [
      'Executed cross-tenant SharePoint and OneDrive migrations using PowerShell and ShareGate while preserving permissions, metadata, and audit history.',
      'Built a Power Automate Desktop (RPA) bot that autonomously crawled thousands of migrated SharePoint Online sites, verified UI integrity, and captured error screenshots.',
      'Rebuilt InfoPath forms as Canvas and Model-driven Power Apps on Dataverse, governed through Dev/Test/Prod managed solution pipelines, DLP policies, and Power BI migration dashboards used by 4 senior managers and 9 team leads.',
    ],
    adr: {
      decision: 'Engineered an unattended Power Automate Desktop (RPA) site-crawler for post-migration validation instead of manual QA spot-checking.',
      alternativesConsidered: 'Manual sampling by QA analysts across migrated site collections.',
      tradeoff:
        'Spent initial sprint capacity handling dynamic page load timing and auth states in the RPA bot, but achieved full coverage across thousands of sites and caught broken web parts before user sign-off.',
    },
    stack: [
      'Power Automate Desktop (RPA)',
      'Power Apps',
      'Power Automate',
      'Dataverse',
      'SharePoint Online',
      'PowerShell',
      'ShareGate',
      'Power BI',
      'ALM & CoE',
    ],
  },
];

const SHARED_RAG_PROJECT = {
  id: 'rag-institutional-chatbot',
  title: 'Context-Aware Institutional RAG Chatbot',
  subtitle: 'Hallucination-resistant semantic retrieval with multi-turn query rewriting',
  period: 'Sep 2025 – Dec 2025',
  metric: '1.0 Context Precision (Ragas)',
  overview:
    'Built a Retrieval-Augmented Generation backend in Python and Flask to answer policy and institutional questions strictly from verified source documents, with architectural portability for local LLM deployment.',
  highlights: [
    'Indexed institutional pages via a resilient caching crawler (Crawl4AI) into a FAISS dense vector index using OpenAI text-embedding-3-large.',
    'Added zero-shot query rewriting so multi-turn follow-up questions resolve coreferences before vector lookup.',
    'Benchmarked retrieval quality with the Ragas evaluation framework, reaching a 1.0 Context Precision score.',
  ],
  stack: ['Python', 'Flask', 'OpenAI API', 'FAISS', 'Crawl4AI', 'Ragas'],
};

const SHARED_CMS_PROJECT = {
  id: 'cms-consolidation-migration',
  title: 'Enterprise CMS Consolidation & Migration',
  subtitle: 'Unifying M-Files and Efecte into a single SharePoint Online architecture',
  period: 'Apr 2023 – Aug 2024',
  metric: 'Zero corruption across multi-source migration',
  overview:
    'Consolidated legacy M-Files and Efecte document repositories into SharePoint Online with automated schema normalization and live migration monitoring.',
  highlights: [
    'Authored custom PowerShell migration scripts to extract documents, normalize metadata schemas, and preserve integrity during transition.',
    'Built interactive Power BI migration dashboards to track progress and flag ingestion anomalies early.',
  ],
  stack: ['SharePoint Online', 'PowerShell', 'Power Apps', 'Power Automate', 'Power BI'],
};

const INDIA_CHURN_PROJECT = {
  id: 'employee-churn-prediction',
  title: 'Predictive Employee Churn Model',
  subtitle: 'Comparative ML pipeline for proactive talent retention',
  period: 'Sep 2024 – Dec 2024',
  metric: '83.0% Accuracy · 0.722 F1 Score',
  overview:
    'Developed and benchmarked supervised classification models to flag attrition risk early for HR planning.',
  highlights: [
    'Implemented end-to-end preprocessing covering missing-value imputation, categorical encoding, and feature engineering.',
    'Evaluated Random Forest, SVM, XGBoost, and CatBoost using confusion matrices and ROC curves, selecting Random Forest at 83.0% accuracy and 0.722 F1.',
  ],
  stack: ['Python', 'Pandas', 'NumPy', 'scikit-learn', 'XGBoost', 'CatBoost'],
};

export const REGIONAL_PROFILES: Record<RegionCode, RegionalProfile> = {
  CA: {
    region: 'CA',
    regionName: 'Canada',
    pageTitle: 'Shubham Yadav — Power Platform Solution Architect & Data/AI Engineer',
    metaDescription:
      'Waterloo, ON based Power Platform Solution Architect (PL-600) and Azure Data/AI Engineer. Master of Applied Computing (Wilfrid Laurier University).',
    showPortrait: false, // Follows Canadian human-rights & PIPEDA anti-bias hiring norms
    locationLabel: 'Waterloo, Ontario',
    workArrangement: 'Open to Hybrid & Remote across Ontario & Canada',
    availabilityNote: 'Available for Full-Time & Contract Roles in Canada',
    phoneDisplay: '+1 (289) 890-3999',
    phoneHref: 'tel:+12898903999',
    email: 'shubhambhagwatyadav@gmail.com',
    linkedin: 'https://linkedin.com/in/shubhambhagwatyadav',
    resumePdfPath: './assets/aistudio/ShubhamYadav_Canada_c274514d.pdf',
    resumeDownloadName: 'Shubham_Yadav_Canada_Resume.pdf',
    resumeButtonLabel: 'Download Resume',
    heroKicker: 'Waterloo, ON · Power Platform Solution Architect (PL-600) · Master of Applied Computing',
    heroHeadline: 'I architect Power Platform, Databricks, and enterprise AI systems that hold up in production.',
    heroSummary:
      'Power Platform Solution Architect and Cloud Data Engineer with 4+ years across life sciences, banking, and Canadian higher education. I focus on breaking low-code limits safely — embedding Canvas Apps inside Power BI, automating Databricks and Azure AI Foundry pipelines, and governing enterprise CoE environments.',
    heroSecondaryNote:
      'Wilfrid Laurier University (M.Applied Computing) · 8 Microsoft Certifications (PL-600, PL-400, AZ-204)',
    recruiterHighlights: [
      { label: 'Location', value: 'Waterloo, ON · Remote / Hybrid Canada' },
      { label: 'Core Credentials', value: 'PL-600 Architect · PL-400 · AZ-204 (8 total)' },
      { label: 'Education', value: 'Master of Applied Computing, Wilfrid Laurier Univ.' },
      { label: 'Focus Domains', value: 'Life Sciences · Banking · Higher Education' },
    ],
    impactMetrics: [
      {
        value: '60%',
        label: 'Faster clinical review',
        context: 'Vital Signs Review Power BI + embedded Power Apps',
      },
      {
        value: '83.5%',
        label: 'Fewer student tickets',
        context: 'Wilfrid Laurier Copilot Studio & portal self-service',
      },
      {
        value: '63+ hrs',
        label: 'Saved every week',
        context: '48 hrs registrar flows + 15 hrs automated RACT risk AI',
      },
      {
        value: '500+',
        label: 'Workflows modernized',
        context: 'Nintex & SharePoint Designer to Power Automate + CoE',
      },
    ],
    experience: [
      {
        id: 'kpi-ca',
        company: 'KPI Partners',
        role: 'Data Analyst II (Power Platform & AI)',
        period: 'Nov 2025 – Present',
        employmentType: 'Full-Time · Global Enterprise Delivery',
        summary:
          'Architecting clinical review applications, Databricks-backed AI Builder pipelines, Azure AI Foundry extraction workflows, and Microsoft Fabric cost governance.',
        achievements: [
          'Architected the Vital Signs Review enterprise app in Power BI and embedded Power Apps, accelerating clinical data evaluation by 60% for Scientific and Medical Reviewers.',
          'Built a Power BI bulk-edit mechanism using Dataverse/SQL Patch and ClearCollect, bypassing the 1,000-record delegation ceiling via Power Automate HTTP webhooks.',
          'Automated business risk categorization (RACT) with chunked Power Automate batches, AI Builder, and Databricks SQL MERGE statements, saving 15+ hours weekly.',
          'Built an automated AI Builder pipeline connected to Azure Databricks to evaluate changed patient vitals and write validated clinical queries into Azure SQL.',
          'Implemented Azure AI Foundry models with Power Automate to extract vendor contract and medical invoice data at 95%+ confidence.',
          'Automated dynamic Microsoft Fabric Capacity scaling using KQL alerts and Azure Logic Apps to eliminate idle compute spend.',
          'Mentored junior and mid-level engineers on Power Platform governance, security boundaries, and architecture reviews.',
        ],
        stack: [
          'Power Apps',
          'Power BI',
          'Power Automate',
          'Azure Databricks',
          'AI Builder',
          'Azure AI Foundry',
          'Azure SQL',
          'Microsoft Fabric',
          'KQL',
        ],
      },
      {
        id: 'wlu-ca',
        company: 'Wilfrid Laurier University',
        role: 'Power Platform Assistant (Co-op)',
        location: 'Waterloo, ON',
        period: 'May 2025 – Aug 2025',
        employmentType: 'Co-op',
        summary:
          'Delivered student portal modernization, Copilot Studio agents, Destiny One REST integrations, and automated registrar workflows under university CoE governance.',
        achievements: [
          'Built webhook-driven Power Automate flows to generate and deliver custom completion certificates automatically, saving 16 hours per week.',
          'Developed Microsoft Copilot Studio agents grounded on a private university knowledge base and redesigned FAQ/tax pages, cutting recurrent queries by 83.5%.',
          'Created a Live Course Catalog connecting Power Pages Cloud Flow API and Power Automate HTTP connectors to the Destiny One REST API, syncing live courses into Dataverse.',
          'Built Canvas and Model-driven Power Apps used daily by 6 staff members to track student requests and Destiny One tickets.',
          'Automated incomplete-profile student outreach via recurring REST API flows, saving 32 hours per week, and supported the transition of 27,000 learners.',
        ],
        stack: [
          'Power Pages',
          'Copilot Studio',
          'Power Automate',
          'Dataverse',
          'Power Apps',
          'Destiny One REST API',
          'CoE Governance',
        ],
      },
      {
        id: 'accenture-ca',
        company: 'Accenture Solutions',
        role: 'Packaged App Development Analyst (SharePoint & Power Platform)',
        period: 'Aug 2021 – Aug 2024',
        employmentType: 'Full-Time · North American & European Clients',
        summary:
          'Delivered enterprise Power Apps, cross-tenant SharePoint migrations, RPA post-migration validation, and Dev/Test/Prod ALM governance across banking and enterprise accounts.',
        achievements: [
          'Architected custom Canvas and Model-driven Power Apps and state-machine approval workflows for North American and European banking clients.',
          'Migrated 500+ Nintex and SharePoint Designer workflows to Power Automate while preserving audit trails and data integrity.',
          'Built an autonomous Power Automate Desktop (RPA) bot to validate UI integrity and capture error screenshots across thousands of migrated SharePoint Online sites.',
          'Replaced deprecated InfoPath forms with responsive Power Apps backed by Dataverse and SharePoint Lists.',
          'Enforced Power Platform ALM and CoE governance across Dev, Test, and Prod using solution layering, environment variables, and DLP policies.',
          'Led sprint delivery with Jira and Confluence and built SharePoint/Power BI migration trackers for 4 senior managers and 9 team leads.',
        ],
        stack: [
          'Power Apps',
          'Power Automate',
          'Power Automate Desktop (RPA)',
          'Dataverse',
          'SharePoint Online',
          'PowerShell',
          'ShareGate',
          'ALM & CoE',
        ],
      },
    ],
    education: [
      {
        degree: 'Master of Applied Computing',
        institution: 'Wilfrid Laurier University',
        location: 'Waterloo, ON',
        period: 'Sep 2024 – Dec 2025',
        focus: 'Distributed systems, applied machine learning, cloud architecture, and software engineering.',
      },
      {
        degree: 'Bachelor of Computer Engineering',
        institution: 'Savitribai Phule University (Computer Engineering)',
        period: 'Apr 2017 – May 2021',
        focus: 'Data structures, relational databases, computer networks, and object-oriented engineering.',
      },
    ],
    projects: [SHARED_RAG_PROJECT, SHARED_CMS_PROJECT],
    contactHeadline: 'Let’s discuss your Power Platform or enterprise AI roadmap.',
    contactSummary:
      'Based in Waterloo, Ontario and open to Senior Power Platform Developer, Solution Architect, and Cloud Data/AI Engineering roles across Canada (hybrid or remote).',
    hiringContextNote: 'Direct Canadian contact · Professional references available upon request.',
    footerLocation: 'Waterloo, Ontario · Canada',
  },

  IN: {
    region: 'IN',
    regionName: 'India',
    pageTitle: 'Shubham Yadav — Power Platform Solution Architect (PL-600) & Enterprise AI Engineer',
    metaDescription:
      'Pune-based Microsoft Certified Power Platform Solution Architect (PL-600, PL-400, AZ-204) specializing in Power Apps, Power Automate, Azure Databricks, and AI Foundry.',
    showPortrait: true, // Professional editorial portrait aligns with Indian enterprise & GCC norms
    portraitSrc: './shubham-yadav.png',
    locationLabel: 'Pune, Maharashtra',
    workArrangement: 'Open to Pune, Bengaluru, Hyderabad, Mumbai · Hybrid & Remote',
    availabilityNote: 'Open to Solution Architect, Lead Power Platform & AI Engineering Roles',
    phoneDisplay: '+91 72760 85461',
    phoneHref: 'tel:+917276085461',
    email: 'shubhambhagwatyadav@gmail.com',
    linkedin: 'https://linkedin.com/in/shubhambhagwatyadav',
    resumePdfPath: './assets/aistudio/ShubhamYadav_PowerPlatform_7193deef.pdf',
    resumeDownloadName: 'Shubham_Yadav_PowerPlatform_Resume.pdf',
    resumeButtonLabel: 'Download Resume',
    heroKicker: 'Pune, Maharashtra · 8x Microsoft Certified (PL-600, PL-400, AZ-204)',
    heroHeadline: 'Power Platform Solution Architect & Azure AI Engineer for enterprise scale.',
    heroSummary:
      '4+ years building production Power Apps, Power Automate, Dataverse, Azure Databricks, and Azure AI Foundry solutions across life sciences, banking, and global consulting. Currently at KPI Partners (Ex-Accenture), owning end-to-end architecture, CoE governance, and technical mentorship.',
    heroSecondaryNote:
      'M.Applied Computing · B.E. Computer Engineering · PL-600 Solution Architect Expert',
    recruiterHighlights: [
      { label: 'Total Experience', value: '4+ Years (KPI Partners · Ex-Accenture)' },
      { label: 'Current Location', value: 'Pune, MH (Open to Bengaluru / Hyd / Remote)' },
      { label: 'Key Certifications', value: 'PL-600 · PL-400 · AZ-204 · AI-900 · SC-900 (+3)' },
      { label: 'Primary Stack', value: 'Power Platform · Dataverse · Databricks · AI Foundry' },
    ],
    impactMetrics: [
      {
        value: '60%',
        label: 'Faster clinical evaluation',
        context: 'Vital Signs Review Power BI + embedded Power Apps',
      },
      {
        value: '70%',
        label: 'Audit cost reduction',
        context: 'Azure AI Foundry replacing brittle Python parsers',
      },
      {
        value: '63+ hrs',
        label: 'Manual effort saved / wk',
        context: 'Automated RACT risk, certificates & REST outreach',
      },
      {
        value: '8 Active',
        label: 'Microsoft Certifications',
        context: 'Including PL-600 Architect, PL-400 & AZ-204',
      },
    ],
    experience: [
      {
        id: 'kpi-in',
        company: 'KPI Partners',
        role: 'Data Analyst II (Power Platform & AI)',
        location: 'Pune, MH',
        period: 'Nov 2025 – Present',
        employmentType: 'Full-Time',
        summary:
          'Leading enterprise Power Platform, Azure Databricks, and Azure AI Foundry solution design while mentoring junior and mid-level engineers on governance and security.',
        achievements: [
          'Designed and developed the Vital Signs Review Power BI report with embedded Power Apps Canvas Apps, accelerating clinical data evaluation by 60% for Scientific and Medical Reviewers.',
          'Engineered a Power BI bulk-edit mechanism using Dataverse/SQL Patch and ClearCollect, bypassing 1,000-record delegation limits via Power Automate HTTP webhooks.',
          'Automated business risk categorization (RACT) using chunked Power Automate arrays, AI Builder, and Databricks SQL MERGE statements, saving 15+ hours weekly.',
          'Built an automated AI Builder pipeline connected to Azure Databricks to inspect new/changed patient vitals and generate clinical queries directly into Azure SQL.',
          'Implemented Azure AI Foundry Content Understanding to cross-reference vendor contracts and medical invoices at 95%+ confidence, replacing a complex Python script with 50% faster processing and 70% cost savings.',
          'Integrated Azure Databricks semantic models into Power BI and automated dynamic Microsoft Fabric Capacity scaling using KQL alerts and Azure Logic Apps.',
          'Guided junior and mid-level engineers on Power Platform governance, DLP security policies, and architectural best practices.',
        ],
        stack: [
          'Power Apps',
          'Power BI',
          'Power Automate',
          'Dataverse',
          'Azure Databricks',
          'Azure AI Foundry',
          'AI Builder',
          'Microsoft Fabric',
          'Logic Apps',
          'KQL',
        ],
      },
      {
        id: 'wlu-in',
        company: 'Wilfrid Laurier University',
        role: 'Power Platform Assistant (Co-op)',
        period: 'May 2025 – Aug 2025',
        employmentType: 'Co-op · Higher Education',
        summary:
          'Architected authenticated Power Pages student portals, Copilot Studio agents, Destiny One REST API pipelines, and automated registrar operations.',
        achievements: [
          'Built an authenticated Power Pages Student Dashboard for real-time enrollment, grades, and financial statements.',
          'Developed a Live Course Catalog connecting Power Pages Cloud Flow API to the Destiny One REST API via Power Automate HTTP connectors, syncing live courses into Dataverse.',
          'Deployed Microsoft Copilot Studio agents grounded on private institutional knowledge bases and redesigned FAQ/tax pages, reducing recurrent student queries by 83.5%.',
          'Automated webhook-triggered certificate generation (saving 16 hrs/wk) and recurring REST API profile notifications (saving 32 hrs/wk).',
          'Built Canvas and Model-driven Power Apps for internal ticket tracking (used daily by 6 staff) and supported a 27,000-user platform migration under CoE governance.',
        ],
        stack: [
          'Power Pages',
          'Copilot Studio',
          'Power Automate',
          'Dataverse',
          'Power Apps',
          'REST APIs',
          'CoE Governance',
        ],
      },
      {
        id: 'accenture-in',
        company: 'Accenture Solutions Pvt. Ltd.',
        role: 'Packaged App Development Analyst (SharePoint & Power Platform)',
        location: 'Pune, MH',
        period: 'Aug 2021 – Aug 2024',
        employmentType: 'Full-Time',
        summary:
          'Delivered enterprise Power Platform modernization, cross-tenant SharePoint migrations, RPA verification bots, and ALM/CoE governance for European banking and global enterprise clients.',
        achievements: [
          'Executed cross-tenant SharePoint Online migrations using PowerShell and ShareGate with zero metadata loss.',
          'Developed an intelligent Power Automate Desktop (RPA) bot that autonomously navigated thousands of migrated SharePoint sites to verify UI integrity and capture error screenshots.',
          'Modernized legacy InfoPath forms into responsive Canvas and Model-driven Power Apps backed by Dataverse and SharePoint Lists for a leading European banking client.',
          'Ensured data integrity across the complex migration of 500+ Nintex and SharePoint Designer workflows to Power Automate.',
          'Enforced Power Platform ALM and CoE governance across Dev, Test, and Prod using managed solutions, environment variables, and DLP compliance policies.',
          'Built SharePoint and Power BI migration dashboards used by 4 senior managers and 9 team leads, and led agile sprint delivery in Jira and Confluence.',
        ],
        stack: [
          'Power Apps',
          'Power Automate',
          'Power Automate Desktop (RPA)',
          'Dataverse',
          'SharePoint Online',
          'SPFx',
          'PowerShell',
          'ShareGate',
          'ALM & CoE',
        ],
      },
    ],
    education: [
      {
        degree: 'Master of Applied Computing',
        institution: 'Wilfrid Laurier University',
        period: 'Sep 2024 – Dec 2025',
        focus: 'Distributed systems, applied machine learning, cloud architecture, and software engineering.',
      },
      {
        degree: 'Bachelor of Computer Engineering',
        institution: 'Pune University',
        location: 'Pune, MH',
        period: 'Apr 2017 – May 2021',
        focus: 'Data structures, algorithms, database management systems, computer networks, and software design.',
      },
    ],
    projects: [SHARED_RAG_PROJECT, SHARED_CMS_PROJECT, INDIA_CHURN_PROJECT],
    contactHeadline: 'Hiring for Power Platform Architecture, GCC Engineering, or Enterprise AI?',
    contactSummary:
      'Based in Pune and open to Senior Power Platform Developer, Solution Architect (PL-600), and Azure Cloud/AI Engineering roles across Pune, Bengaluru, Hyderabad, Mumbai, or Remote.',
    hiringContextNote: 'Direct Pune contact · Complete Microsoft Learn credential transcripts available on request.',
    footerLocation: 'Pune, Maharashtra · India',
  },
};
