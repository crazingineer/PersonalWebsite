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
    tier: 'expert',
    focus: 'Enterprise topologies, Dataverse modeling, ALM governance, and system integration.',
    roleLenses: ['architect', 'developer'],
  },
  {
    code: 'DP-203',
    name: 'Azure Data Engineer Associate',
    category: 'Data',
    tier: 'associate',
    focus: 'Cloud data pipelines, Azure Databricks, SQL warehousing, batch ETL, and data security.',
    roleLenses: ['data-ai', 'architect'],
  },
  {
    code: 'PL-400',
    name: 'Power Platform Developer Associate',
    category: 'Developer',
    tier: 'associate',
    focus: 'Custom Power Fx logic, PCF components, Dataverse APIs, and Azure webhook integrations.',
    roleLenses: ['developer', 'architect'],
  },
  {
    code: 'AZ-204',
    name: 'Developing Solutions for Microsoft Azure',
    category: 'Cloud',
    tier: 'associate',
    focus: 'Azure Functions, Logic Apps, storage pipelines, cloud security, and API integration.',
    roleLenses: ['developer', 'data-ai', 'architect'],
  },
  {
    code: 'AI-900',
    name: 'Microsoft Azure AI Fundamentals',
    category: 'AI',
    tier: 'fundamentals',
    focus: 'Document extraction, Azure AI Foundry workflows, NLP evaluation, and responsible AI.',
    roleLenses: ['data-ai'],
  },
  {
    code: 'SC-900',
    name: 'Security, Compliance, and Identity Fundamentals',
    category: 'Fundamentals',
    tier: 'fundamentals',
    focus: 'Microsoft Entra ID, DLP policy boundaries, role-based access, and tenant governance.',
    roleLenses: ['architect'],
  },
  {
    code: 'PL-900',
    name: 'Microsoft Power Platform Fundamentals',
    category: 'Fundamentals',
    tier: 'fundamentals',
    focus: 'Power Apps, Power Automate, Power BI, Power Pages, and Copilot Studio foundations.',
    roleLenses: ['developer'],
  },
  {
    code: 'AZ-900',
    name: 'Microsoft Azure Fundamentals',
    category: 'Fundamentals',
    tier: 'fundamentals',
    focus: 'Azure cloud architecture, cost governance, compute scaling, and networking basics.',
    roleLenses: ['data-ai', 'architect'],
  },
  {
    code: 'MS-900',
    name: 'Microsoft 365 Fundamentals',
    category: 'Fundamentals',
    tier: 'fundamentals',
    focus: 'SharePoint Online administration, M365 security posture, and enterprise collaboration.',
    roleLenses: ['developer'],
  },
];

export const SHARED_SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Power Platform & Applied AI',
    description: 'End-to-end enterprise apps, portals, automation, governance, and embedded AI workflows.',
    items: [
      'Power Apps (Canvas & Model-driven)',
      'Power Automate (Cloud, HTTP Webhooks & Try-Catch State Machines)',
      'Power Automate Desktop (RPA)',
      'Power Pages (Liquid, Web APIs, RBAC)',
      'Microsoft Dataverse (Managed Solutions & Layering)',
      'Power BI & Semantic Modeling',
      'Power Fx (Patch, ClearCollect, @chunk, @coalesce)',
      'Microsoft Copilot Studio',
      'AI Builder',
      'Azure AI Foundry (Content Understanding)',
    ],
    roleLenses: ['architect', 'developer', 'data-ai'],
  },
  {
    category: 'Cloud, Data Engineering & Integrations',
    description: 'Hybrid SQL ETL orchestration, high-throughput Databricks batching, GraphQL/REST APIs, and FinOps scaling.',
    items: [
      'Azure Databricks (SQL MERGE & Delta)',
      'Microsoft SQL Server & Azure SQL (T-SQL, sp_executesql)',
      'On-Premises Data Gateway (TLS 1.2 & SQL Agent)',
      'Microsoft Fabric & KQL Alerts',
      'Azure Functions & Logic Apps',
      'REST APIs, GraphQL API v2 & Microsoft Graph',
      'FAISS Vector Search, Crawl4AI & Ragas Evaluation',
      'Power BI REST API Async Refresh Automation',
    ],
    roleLenses: ['data-ai', 'architect'],
  },
  {
    category: 'SharePoint, Enterprise Migration & Governance',
    description: 'Large-scale tenant consolidation, DLP enforcement, and CI/CD ALM pipelines.',
    items: [
      'SharePoint Online',
      'SPFx, Fluent UI & PnP Framework',
      'ShareGate, PowerShell & Microsoft Migration Manager',
      'Nintex & InfoPath Modernization',
      'Power Platform CoE, DLP & RBAC Governance',
      'Azure DevOps CI/CD & Power Platform Pipelines',
    ],
    roleLenses: ['architect', 'developer'],
  },
  {
    category: 'Languages, Systems & Delivery',
    description: 'Production scripting, backend APIs, parallel systems fundamentals, and Agile/ITIL ownership.',
    items: [
      'SQL (T-SQL, Databricks SQL)',
      'Python (Flask, Pandas, scikit-learn, SMOTE)',
      'C# / .NET',
      'TypeScript & JavaScript (React, Liquid)',
      'PowerShell',
      'C/C++ (MPI, OpenMP, CUDA Parallel Systems)',
      'Git, Jira, Confluence, Visio, BRD/PDD/SDD Authoring',
    ],
    roleLenses: ['developer', 'data-ai'],
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'vital-signs-clinical-platform',
    domain: 'Healthcare',
    domainLabel: 'Life Sciences · Clinical Analytics',
    title: 'Vital Signs Review & Embedded Clinical AI Platform',
    organization: 'KPI Partners',
    brandKey: 'kpi-partners',
    role: 'Data Analyst II (Power Platform & AI)',
    period: 'Nov 2025 – Present',
    summary:
      'Unified clinical vitals review by embedding a bulk-edit Canvas & Model-driven Power Apps experience inside Power BI and pairing Azure Databricks with an update-only AI Builder anomaly pipeline.',
    metrics: [
      { value: '60%', label: 'Faster clinical data evaluation' },
      { value: '1,000+', label: 'Delegation limit bypassed' },
      { value: '0', label: 'Orphaned SQL records allowed' },
    ],
    problem:
      'Scientific and Medical Reviewers had to cross-check patient vitals across separate tools, hit Power Apps’ 1,000-record delegation ceiling during bulk updates, and wait on manual dataset refreshes.',
    solution: [
      'Built the Vital Signs Review semantic model and custom visuals in Power BI with deeply embedded Canvas and Model-driven Power Apps for inline reviewer sign-off.',
      'Engineered single-record and bulk-edit updates with Dataverse/SQL Patch and ClearCollect, triggering async Power BI REST dataset refreshes via Power Automate HTTP webhooks with HTTP 429 backoff and requestId polling.',
      'Connected Power Automate to Azure Databricks to pull new and changed visits, splitting absolute vitals from visit-over-visit deltas before running a custom AI Builder clinical prompt validated via ParseJson into dm_query and medical_query.',
    ],
    adr: {
      decision:
        'Enforced strict update-only persistence (GetItems_V2 lookup followed by PatchItem_V2) and explicitly disabled record creation (PostItem_V2).',
      alternativesConsidered:
        'Standard upsert logic that automatically inserts rows whenever a matching record_id is missing.',
      tradeoff:
        'We intentionally gave up auto-upsert convenience. In regulated clinical tables, an orphan row created by an upstream sync lag or ID mismatch is far riskier than rejecting an unverified write.',
    },
    stack: [
      'Power BI',
      'Power Apps (Canvas & Model-driven)',
      'Power Automate',
      'Azure Databricks',
      'AI Builder',
      'Azure SQL',
      'Power BI REST API',
    ],
    roleLenses: ['architect', 'developer', 'data-ai'],
    architectureFlowId: 'medical-review-orchestrator',
  },
  {
    id: 'hybrid-sql-wave-etl-orchestrator',
    domain: 'Cloud & Data',
    domainLabel: 'Enterprise Insurance · Hybrid SQL ETL',
    title: 'Multi-Wave Hybrid Cloud/On-Prem SQL ETL Orchestrator & Recovery',
    organization: 'KPI Partners',
    brandKey: 'kpi-partners',
    role: 'Data Analyst II (Power Platform & AI)',
    period: '2026',
    summary:
      'Architected a 4-tier hybrid orchestration blueprint packaged as a Managed Dataverse Solution to migrate 18 legacy QlikView QVD applications into Power BI semantic schemas across an On-Premises Data Gateway.',
    metrics: [
      { value: '18 apps', label: 'QlikView QVD models unified' },
      { value: '≤24 hr', label: 'Pre-flight freshness gate' },
      { value: '18 hr', label: 'Interactive Outlook recovery loop' },
    ],
    problem:
      'Migrating 18 interdependent reporting applications from on-premises linked servers risked stale upstream loads, 120-second gateway timeouts on long queries, and brittle overnight batch failures requiring manual DBA intervention.',
    solution: [
      'Designed a SQL metadata control plane (pre-check tables, wave config, and execution log) gated by a ≤24-hour pre-flight freshness procedure inspecting sys.tables.modify_date and index usage statistics.',
      'Built a single schema-deterministic wrapper stored procedure enforcing TRY...CATCH logging plus dual verification (SQL return code 0 and post-run modify_date checks), orchestrated across concurrency-locked sequential Waves 1–3 (DoP = 1) with async SQL Agent polling for >110s jobs.',
      'Implemented an in-place Do-Until interactive recovery loop sending 18-hour actionable Outlook cards (Rerun, Cancel, Stop) paired with a deadlock-safe child Recovery Flow—verified live through injected SQL fault tests (Errors 2812 & 208).',
    ],
    adr: {
      decision:
        'Decoupled the "Stop flow" action into a child Recovery Flow responding before disabling/re-enabling the schedule, and paired SQL exit code 0 with post-run modify_date verification.',
      alternativesConsidered:
        'Allowing the parent flow to disable itself directly and trusting stored procedure exit codes without table-modification checks.',
      tradeoff:
        'Added a dedicated child recovery flow and metadata table overhead, but eliminated self-termination deadlocks and caught silent no-op SQL runs before downstream Power BI refreshes.',
    },
    stack: [
      'Power Automate',
      'Dataverse Managed Solutions',
      'Microsoft SQL Server (T-SQL)',
      'On-Premises Data Gateway',
      'SQL Server Agent',
      'Power BI',
      'Actionable Outlook Cards',
    ],
    roleLenses: ['architect', 'data-ai'],
    architectureFlowId: 'hybrid-sql-wave-etl',
  },
  {
    id: 'ract-risk-and-fabric-scaling',
    domain: 'Cloud & Data',
    domainLabel: 'Enterprise Risk · Cloud FinOps',
    title: 'High-Throughput Risk Classification (RACT) & Dynamic Fabric Scaling',
    organization: 'KPI Partners',
    brandKey: 'kpi-partners',
    role: 'Data Analyst II (Power Platform & AI)',
    period: 'Nov 2025 – Present',
    summary:
      'Replaced slow row-by-row risk classification with a 20-thread chunked AI pipeline writing back via atomic Databricks SQL MERGE statements, paired with KQL-triggered Fabric scaling and safety-gated GraphQL syncs.',
    metrics: [
      { value: '15+ hrs/wk', label: 'Manual risk assessment saved' },
      { value: '20 threads', label: 'Parallel chunked execution' },
      { value: 'On-demand', label: 'KQL-triggered Fabric scaling' },
    ],
    problem:
      'Classifying thousands of free-text business risk descriptions iteratively triggered Power Automate timeouts and database lock contention, while always-on Fabric capacity wasted idle cloud spend.',
    solution: [
      'Partitioned incoming Databricks query results into 100-item chunks using @chunk() and processed batches across 20 concurrent worker threads through AI Builder.',
      'Compacted classified outputs via Select and Join into an atomic Databricks SQL MERGE INTO statement (strictly update-only, omitting WHEN NOT MATCHED THEN INSERT) to eliminate per-row table locks.',
      'Wired KQL log alerts into Azure Logic Apps to scale Microsoft Fabric capacity on demand, and engineered a scheduled OneDrive-to-Monday.com GraphQL API v2 upsert flow protected by an archive sanity gate (rowsRead ≥ 150 and ≥ 80% of board count).',
    ],
    adr: {
      decision:
        'Moved from connector-level row updates to batched SQL MERGE INTO value tables with 100-record chunks and added a two-threshold archive sanity gate on external GraphQL syncs.',
      alternativesConsidered:
        'Default sequential Apply-to-Each connector updates against Databricks/SQL and unguarded delta archiving.',
      tradeoff:
        'Constructing a SQL values matrix required stricter string escaping and schema validation in Power Automate, but cut runtime dramatically, removed lock contention, and prevented accidental bulk archival from truncated spreadsheets.',
    },
    stack: [
      'Power Automate',
      'AI Builder',
      'Azure Databricks SQL',
      'Microsoft Fabric',
      'KQL Alerts',
      'Azure Logic Apps',
      'GraphQL API v2',
    ],
    roleLenses: ['data-ai', 'architect'],
    architectureFlowId: 'ract-batch-pipeline',
  },
  {
    id: 'ai-foundry-contract-audit',
    domain: 'Cloud & Data',
    domainLabel: 'Financial Compliance · Document AI',
    title: 'Automated Vendor Contract & Medical Invoice Auditing',
    organization: 'KPI Partners',
    brandKey: 'kpi-partners',
    role: 'Data Analyst II (Power Platform & AI)',
    period: '2026',
    summary:
      'Replaced a brittle custom Python parser with a supervised Azure AI Foundry Content Understanding analyzer to catch procedure pricing disparities automatically.',
    metrics: [
      { value: '95%+', label: 'Extraction confidence score' },
      { value: '80%', label: 'Fewer manual data-entry errors' },
      { value: '70%', label: 'Processing cost reduction' },
    ],
    problem:
      'Auditors relied on a complex custom Python script to compare medical invoices against multi-page vendor contracts; minor vendor layout changes broke extraction and forced manual reconciliation.',
    solution: [
      'Curated and manually labeled a supervised ground-truth corpus of 20 vendor contracts and 50 paired medical invoices to establish a domain extraction taxonomy across deliverables, billing terms, and rate caps.',
      'Trained a custom Azure AI Foundry Content Understanding analyzer achieving 95%+ confidence accuracy.',
      'Orchestrated automated cross-referencing through Power Automate to flag pricing discrepancies before payout approval—delivering 50% faster processing, 80% fewer manual errors, and 70% cost savings.',
    ],
    adr: {
      decision:
        'Invested upfront in training a custom domain-labeled Content Understanding analyzer instead of zero-shot LLM prompts or maintaining regex parsers.',
      alternativesConsidered:
        'Expanding the existing Python regex/PDF extraction script or running uncalibrated zero-shot GPT prompts.',
      tradeoff:
        'Labeling 70 documents took dedicated upfront effort with domain stakeholders, but delivered consistent 95%+ confidence scores and eliminated ongoing parser breakage.',
    },
    stack: [
      'Azure AI Foundry',
      'Content Understanding',
      'Power Automate',
      'Custom Taxonomy Modeling',
    ],
    roleLenses: ['data-ai', 'architect', 'developer'],
    architectureFlowId: 'ai-foundry-audit-poc',
  },
  {
    id: 'laurier-student-lifecycle',
    domain: 'Higher Ed',
    domainLabel: 'Higher Education · Portals & Copilot',
    title: 'Student Self-Service Portal, Copilot Agents & Registrar Automation',
    organization: 'Wilfrid Laurier University',
    brandKey: 'wilfrid-laurier',
    role: 'Power Platform Assistant (Co-op)',
    period: 'May 2025 – Aug 2025',
    summary:
      'Cut repetitive registrar workload by 48 hours/week (up to 80% manual reduction) and dropped recurring student queries by 83.5% using Power Pages, Copilot Studio, and Destiny One REST integrations.',
    metrics: [
      { value: '83.5%', label: 'Drop in recurrent student queries' },
      { value: '48 hrs/wk', label: 'Staff hours saved (32 + 16)' },
      { value: '27,000', label: 'Learners transitioned to Destiny One' },
    ],
    problem:
      'Registrar teams manually generated course certificates, emailed incomplete student profiles, and handled high volumes of repetitive FAQ and tax inquiries during a 27,000-user platform transition.',
    solution: [
      'Built an authenticated Power Pages Student Dashboard enforcing custom web roles and table permissions, plus a Live Course Catalog connecting Power Pages Cloud Flow API → Power Automate HTTP connectors → Destiny One REST API → Dataverse.',
      'Deployed Microsoft Copilot Studio agents grounded on a private institutional knowledge base alongside updated FAQ and tax documentation.',
      'Automated webhook-triggered certificate delivery (saving 16 hrs/wk) and recurring REST API + Microsoft Graph outreach (saving 32 hrs/wk), plus internal Canvas & Model-driven ticket apps used daily by 6 staff members.',
    ],
    adr: {
      decision:
        'Routed Power Pages Live Course Catalog lookups through a server-side Power Automate mediation layer into Dataverse rather than direct browser API calls.',
      alternativesConsidered:
        'Calling Destiny One REST endpoints directly from client-side portal scripts.',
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
      'Microsoft Graph',
      'CoE Governance',
    ],
    roleLenses: ['developer', 'architect'],
  },
  {
    id: 'accenture-banking-migration-rpa',
    domain: 'Enterprise Migration',
    domainLabel: 'Banking & Enterprise · Migration & RPA',
    title: 'Cross-Tenant SharePoint Modernization, 500+ Workflows & RPA QA',
    organization: 'Accenture Solutions',
    brandKey: 'accenture',
    role: 'Packaged App Development Analyst',
    period: 'Aug 2021 – Aug 2024',
    summary:
      'Modernized 500+ Nintex/SharePoint Designer workflows, deprecated InfoPath forms, and external banking portals for European BFSI and North American clients—cutting cycle times 40% and improving compliance 30%.',
    metrics: [
      { value: '500+', label: 'Legacy workflows migrated' },
      { value: '40%', label: 'Faster user cycle times' },
      { value: '30%', label: 'Compliance & manual input gains' },
    ],
    problem:
      'Cross-tenant SharePoint migrations left thousands of sites needing post-cutover UI verification, while legacy InfoPath forms and Nintex workflows carried compliance and maintenance risk.',
    solution: [
      'Executed cross-tenant SharePoint and OneDrive migrations using PowerShell, ShareGate, and Microsoft Migration Manager while preserving permissions, retention rules, and audit history.',
      'Built an intelligent Power Automate Desktop (RPA) testing framework that autonomously crawled thousands of migrated SharePoint Online sites, verified UI integrity, logged metrics, and captured error screenshots.',
      'Rebuilt InfoPath forms into Canvas/Model-driven Power Apps and deployed secure external Power Pages portals (Liquid templates, Web APIs, custom web roles) plus SPFx React webparts, governed via Dev/Test/Prod Azure DevOps ALM pipelines and Power BI trackers used by 4 senior managers and 9 team leads.',
    ],
    adr: {
      decision:
        'Engineered an unattended Power Automate Desktop (RPA) site-crawler for post-migration validation instead of manual QA spot-checking.',
      alternativesConsidered:
        'Manual sampling by QA analysts across migrated site collections.',
      tradeoff:
        'Spent initial sprint capacity handling dynamic page load timing and auth states in the RPA bot, but achieved full coverage across thousands of sites and caught broken web parts before user sign-off.',
    },
    stack: [
      'Power Automate Desktop (RPA)',
      'Power Apps',
      'Power Pages (Liquid)',
      'Power Automate',
      'Dataverse',
      'SharePoint Online',
      'SPFx (React)',
      'PowerShell',
      'ShareGate',
      'Azure DevOps ALM',
    ],
    roleLenses: ['developer', 'architect'],
  },
];

const SHARED_RAG_PROJECT = {
  id: 'rag-institutional-chatbot',
  title: 'Context-Aware Institutional RAG Chatbot',
  subtitle: 'Hallucination-resistant semantic retrieval with multi-turn coreference rewriting',
  period: 'Sep 2025 – Mar 2026',
  metric: 'Ragas 1.00 Precision · 0.99 Relevancy',
  overview:
    'Built a Retrieval-Augmented Generation backend in Python and Flask to answer policy and institutional questions strictly from verified documents—refusing 100% of out-of-domain prompts with drop-in offline Llama 3 / Mistral readiness.',
  highlights: [
    'Built a resumable Crawl4AI ingestion pipeline tokenized with tiktoken (2048-token sliding window, 64-token overlap) into a FAISS dense vector index using text-embedding-3-large (d = 3072).',
    'Implemented zero-shot coreference query rewriting (90% multi-turn resolution) and cosine top-K = 8 retrieval with dynamic context packing.',
    'Benchmarked with Ragas: 95% top-3 retrieval accuracy, 1.00 Context Precision, 0.99 Answer Relevancy, and 0.85 Faithfulness.',
  ],
  stack: ['Python', 'Flask', 'OpenAI API', 'FAISS', 'Crawl4AI', 'tiktoken', 'Ragas'],
};

const SHARED_CMS_PROJECT = {
  id: 'cms-consolidation-migration',
  title: 'Enterprise CMS Consolidation & Migration',
  subtitle: 'Unifying M-Files and Efecte into a single SharePoint Online architecture',
  period: 'Apr 2023 – Aug 2024',
  metric: 'Zero corruption across multi-source migration',
  overview:
    'Consolidated legacy M-Files and Efecte document repositories into SharePoint Online with automated schema normalization, reconciliation checks, and live migration telemetry.',
  highlights: [
    'Authored custom PowerShell ETL migration scripts and REST endpoint transformations to normalize metadata schemas and preserve integrity.',
    'Built interactive Power BI telemetric KPI dashboards tracking data completeness, error rates, and operational throughput.',
  ],
  stack: ['SharePoint Online', 'PowerShell', 'Power Apps', 'Power Automate', 'Power BI'],
};

const INDIA_CHURN_PROJECT = {
  id: 'employee-churn-prediction',
  title: 'Predictive Employee Churn Model',
  subtitle: 'Comparative ML pipeline with SMOTE class balancing for retention planning',
  period: 'Sep 2024 – Dec 2024',
  metric: '83.0% Accuracy · 0.722 F1 Score',
  overview:
    'Built a binary classification pipeline on 4,653 employee records to identify attrition risk early using missing-value imputation, feature scaling, and SMOTE oversampling.',
  highlights: [
    'Benchmarked Random Forest, Logistic Regression, SVM, XGBoost, and CatBoost using confusion matrices and ROC curves.',
    'Selected Random Forest at 83.0% accuracy and 0.722 F1, surfacing tenure, payment tier, city, and domain experience as primary churn signals.',
  ],
  stack: ['Python', 'Pandas', 'NumPy', 'scikit-learn', 'SMOTE', 'XGBoost', 'CatBoost'],
};

export const REGIONAL_PROFILES: Record<RegionCode, RegionalProfile> = {
  CA: {
    region: 'CA',
    regionName: 'Canada',
    pageTitle: 'Shubham Yadav — Power Platform Solution Architect & Data/AI Engineer',
    metaDescription:
      'Waterloo, ON based Power Platform Solution Architect (PL-600) and Azure Data/AI Engineer (DP-203, AZ-204). Master of Applied Computing (Wilfrid Laurier University).',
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
    heroKicker: 'Waterloo, ON · Solution Architect (PL-600) · Azure Data Engineer (DP-203)',
    heroHeadline: 'I architect Power Platform, Databricks, and enterprise AI systems that hold up in production.',
    heroSummary:
      'Power Platform Solution Architect and Azure Data/AI Engineer with 4+ years across life sciences, insurance, banking, and Canadian higher education. I design systems that scale safely beyond low-code defaults—embedding Canvas Apps inside Power BI, orchestrating hybrid SQL/Databricks pipelines, and governing enterprise CoE environments.',
    heroSecondaryNote:
      'Wilfrid Laurier University (M.Applied Computing) · 9 Microsoft Certifications (PL-600, DP-203, PL-400, AZ-204)',
    recruiterHighlights: [
      { label: 'Location', value: 'Waterloo, ON · Remote / Hybrid Canada' },
      { label: 'Core Credentials', value: 'PL-600 · DP-203 · PL-400 · AZ-204 (9 MS total)' },
      { label: 'Education', value: 'Master of Applied Computing, Wilfrid Laurier Univ.' },
      { label: 'Focus Domains', value: 'Life Sciences · Insurance · Banking · Higher Ed' },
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
        brandKey: 'kpi-partners',
        role: 'Data Analyst II (Power Platform, AI & Data Engineering)',
        period: 'Nov 2025 – Present',
        employmentType: 'Full-Time · Global Enterprise Delivery',
        summary:
          'Architecting clinical review applications, hybrid multi-wave SQL ETL orchestrators, Databricks-backed AI Builder pipelines, Azure AI Foundry extraction workflows, and Microsoft Fabric cost governance.',
        achievements: [
          'Architected the Vital Signs Review enterprise app in Power BI with embedded Canvas and Model-driven Power Apps, accelerating clinical data evaluation by 60% for Scientific and Medical Reviewers.',
          'Built a Power BI bulk-edit mechanism using Dataverse/SQL Patch and ClearCollect, bypassing the 1,000-record delegation ceiling via async Power Automate HTTP webhooks with HTTP 429 retry loops.',
          'Architected a 4-tier hybrid cloud/on-prem SQL ETL orchestrator (Managed Dataverse Solution over TLS 1.2 On-Premises Data Gateway) migrating 18 QlikView QVD apps with ≤24h freshness checks, dual-verified stored procedure wrappers, sequential Waves 1–3, and an 18h interactive Outlook recovery loop.',
          'Automated business risk categorization (RACT) with 100-item @chunk() batches, 20-thread parallel AI Builder pools, and atomic Databricks SQL MERGE statements, saving 15+ hours weekly.',
          'Implemented Azure AI Foundry Content Understanding trained on 70 annotated contracts and invoices, reaching 95%+ confidence, 50% faster processing, 80% fewer manual errors, and 70% cost savings.',
          'Engineered a scheduled OneDrive-to-Monday.com GraphQL API v2 upsert integration with composite-key matching and an archive safety gate (rowsRead ≥ 150 and ≥ 80%), plus KQL/Logic Apps auto-scaling for Microsoft Fabric Capacity.',
          'Authored Process Design Documents (PDDs) and runbooks, delivered tier-3 production support, and mentored junior and mid-level engineers on Power Platform governance and CoE architecture.',
        ],
        stack: [
          'Power Apps',
          'Power BI',
          'Power Automate',
          'Azure Databricks',
          'Microsoft SQL Server',
          'AI Builder',
          'Azure AI Foundry',
          'Microsoft Fabric',
          'GraphQL API v2',
          'KQL',
        ],
      },
      {
        id: 'wlu-ca',
        company: 'Wilfrid Laurier University',
        brandKey: 'wilfrid-laurier',
        role: 'Power Platform Assistant (Co-op)',
        location: 'Waterloo, ON',
        period: 'May 2025 – Aug 2025',
        employmentType: 'Co-op',
        summary:
          'Delivered authenticated Power Pages student portals, Copilot Studio agents, Destiny One REST integrations, and automated registrar workflows under university CoE governance.',
        achievements: [
          'Designed an authenticated Power Pages Student Dashboard enforcing custom web roles and role-based table permissions for real-time enrollment, grades, and financial statements.',
          'Built webhook-driven Power Automate flows to generate and deliver custom completion certificates automatically (saving 16 hrs/wk) and recurring REST API + Microsoft Graph outreach (saving 32 hrs/wk; up to 80% manual workload reduction).',
          'Developed Microsoft Copilot Studio agents grounded on a private university knowledge base and redesigned FAQ/tax pages, cutting recurrent queries by 83.5%.',
          'Created a Live Course Catalog connecting Power Pages Cloud Flow API and Power Automate HTTP connectors to the Destiny One REST API, syncing live courses into Dataverse.',
          'Built Canvas and Model-driven Power Apps used daily by 6 staff members and supported the transition of 27,000 learners under Dev/Test/Prod CoE governance.',
        ],
        stack: [
          'Power Pages',
          'Copilot Studio',
          'Power Automate',
          'Dataverse',
          'Power Apps',
          'Destiny One REST API',
          'Microsoft Graph',
          'CoE Governance',
        ],
      },
      {
        id: 'accenture-ca',
        company: 'Accenture Solutions',
        brandKey: 'accenture',
        role: 'Packaged App Development Analyst (SharePoint & Power Platform)',
        period: 'Aug 2021 – Aug 2024',
        employmentType: 'Full-Time · North American & European Clients',
        summary:
          'Delivered enterprise Power Apps, external Power Pages portals, cross-tenant SharePoint migrations, Power Automate Desktop RPA validation, and Dev/Test/Prod CI/CD ALM governance across BFSI and Fortune 500 accounts.',
        achievements: [
          'Architected custom Canvas and Model-driven Power Apps, state-machine approval workflows, and Power Pages portals (Liquid templates, Web APIs, RBAC) for North American and European banking clients—cutting cycle times by 40% and manual inputs by 30%.',
          'Migrated 500+ Nintex and SharePoint Designer workflows to Power Automate while preserving business logic and improving regulatory/audit compliance by 30%.',
          'Built an autonomous Power Automate Desktop (RPA) framework to validate UI integrity, log execution metrics, and capture error screenshots across thousands of migrated SharePoint Online sites.',
          'Replaced deprecated InfoPath forms with responsive Power Apps and built custom SPFx React webparts to improve UX and data accessibility.',
          'Administered Power Platform CoE governance, DLP policies, and managed CI/CD ALM pipelines across Dev, Test/UAT, and Prod via Azure DevOps.',
          'Led Agile/Scrum sprint delivery in Jira and Confluence and built SharePoint/Power BI migration trackers for 4 senior managers and 9 team leads.',
        ],
        stack: [
          'Power Apps',
          'Power Pages (Liquid)',
          'Power Automate',
          'Power Automate Desktop (RPA)',
          'Dataverse',
          'SharePoint Online',
          'SPFx (React)',
          'PowerShell',
          'ShareGate',
          'Azure DevOps ALM',
        ],
      },
    ],
    education: [
      {
        degree: 'Master of Applied Computing',
        institution: 'Wilfrid Laurier University',
        institutionKey: 'wilfrid-laurier',
        campusImageAlt: 'Wilfrid Laurier University campus building facade with university coat of arms',
        location: 'Waterloo, ON',
        period: 'Sep 2024 – Dec 2025',
        focus:
          'Machine learning, institutional RAG systems, enterprise computing, and advanced parallel programming (MPI, OpenMP, CUDA GPU kernels achieving up to 144.7× speedup).',
      },
      {
        degree: 'Bachelor of Computer Engineering',
        institution: 'Savitribai Phule University (Computer Engineering)',
        institutionKey: 'sppu',
        campusImageAlt: 'Historic stone Main Building of Savitribai Phule University',
        period: 'Apr 2017 – May 2021',
        focus: 'Data structures, relational databases, computer networks, and object-oriented engineering.',
      },
    ],
    projects: [SHARED_RAG_PROJECT, SHARED_CMS_PROJECT],
    contactHeadline: 'Let’s discuss your Power Platform or enterprise AI roadmap.',
    contactSummary:
      'Based in Waterloo, Ontario and open to Senior Power Platform Developer, Solution Architect (PL-600), and Cloud Data/AI Engineering (DP-203) roles across Canada (hybrid or remote).',
    hiringContextNote: 'Direct Canadian contact · Professional references available upon request.',
    footerLocation: 'Waterloo, Ontario · Canada',
  },

  IN: {
    region: 'IN',
    regionName: 'India',
    pageTitle: 'Shubham Yadav — Power Platform Solution Architect (PL-600) & Azure Data/AI Engineer',
    metaDescription:
      'Pune-based Microsoft Certified Power Platform Solution Architect (PL-600, DP-203, PL-400, AZ-204) specializing in Power Apps, Power Automate, Azure Databricks, and AI Foundry.',
    showPortrait: true, // India executive profile card header (supports optional headshot when bundled in public/)
    locationLabel: 'Pune, Maharashtra',
    workArrangement: 'Open to Pune, Bengaluru, Hyderabad, Mumbai · Hybrid & Remote',
    availabilityNote: 'Open to Solution Architect, Lead Power Platform & Azure Data/AI Roles',
    phoneDisplay: '+91 72760 85461',
    phoneHref: 'tel:+917276085461',
    email: 'shubhambhagwatyadav@gmail.com',
    linkedin: 'https://linkedin.com/in/shubhambhagwatyadav',
    resumePdfPath: './assets/aistudio/ShubhamYadav_PowerPlatform_7193deef.pdf',
    resumeDownloadName: 'Shubham_Yadav_PowerPlatform_Resume.pdf',
    resumeButtonLabel: 'Download Resume',
    heroKicker: 'Pune, Maharashtra · 9x Microsoft Certified (PL-600, DP-203, PL-400, AZ-204)',
    heroHeadline: 'Power Platform Solution Architect & Azure Data/AI Engineer for enterprise scale.',
    heroSummary:
      '4+ years building production Power Apps, Power Automate, Dataverse, hybrid SQL ETL orchestrators, Azure Databricks, and Azure AI Foundry solutions across life sciences, insurance, banking, and global consulting. Currently at KPI Partners (Ex-Accenture), owning end-to-end architecture, CoE governance, and technical mentorship.',
    heroSecondaryNote:
      'M.Applied Computing · B.E. Computer Engineering · PL-600 Architect & DP-203 Data Engineer',
    recruiterHighlights: [
      { label: 'Total Experience', value: '4+ Years (KPI Partners · Ex-Accenture)' },
      { label: 'Current Location', value: 'Pune, MH (Open to Bengaluru / Hyd / Remote)' },
      { label: 'Key Certifications', value: 'PL-600 · DP-203 · PL-400 · AZ-204 (+5 MS)' },
      { label: 'Primary Stack', value: 'Power Platform · Dataverse · Databricks · AI Foundry' },
    ],
    impactMetrics: [
      {
        value: '60%',
        label: 'Faster clinical evaluation',
        context: 'Vital Signs Review Power BI + embedded Power Apps',
      },
      {
        value: '80%',
        label: 'Fewer manual audit errors',
        context: 'Azure AI Foundry (70% cost & 50% time reduction)',
      },
      {
        value: '63+ hrs',
        label: 'Manual effort saved / wk',
        context: 'Automated RACT risk, certificates & REST outreach',
      },
      {
        value: '9 Active',
        label: 'Microsoft Certifications',
        context: 'PL-600 Architect, DP-203 Data, PL-400 & AZ-204',
      },
    ],
    experience: [
      {
        id: 'kpi-in',
        company: 'KPI Partners',
        brandKey: 'kpi-partners',
        role: 'Data Analyst II (Power Platform, AI & Data Engineering)',
        location: 'Pune, MH',
        period: 'Nov 2025 – Present',
        employmentType: 'Full-Time',
        summary:
          'Leading enterprise Power Platform, hybrid SQL ETL orchestration, Azure Databricks, and Azure AI Foundry solution design while mentoring junior and mid-level engineers on governance and security.',
        achievements: [
          'Designed and developed the Vital Signs Review Power BI report with embedded Canvas and Model-driven Power Apps, accelerating clinical data evaluation by 60% for Scientific and Medical Reviewers.',
          'Engineered a Power BI bulk-edit mechanism using Dataverse/SQL Patch and ClearCollect, bypassing 1,000-record delegation limits via async Power Automate HTTP webhooks with HTTP 429 retry loops.',
          'Architected a 4-tier hybrid cloud/on-prem SQL ETL orchestrator (Managed Dataverse Solution over TLS 1.2 On-Premises Data Gateway) migrating 18 QlikView QVD applications with ≤24h freshness checks, dual-verified stored procedures, sequential Waves 1–3, and an 18h Outlook recovery loop.',
          'Automated business risk categorization (RACT) using 100-item @chunk() arrays, 20-thread parallel AI Builder pools, and atomic Databricks SQL MERGE statements, saving 15+ hours weekly.',
          'Implemented Azure AI Foundry Content Understanding on 70 labeled contracts and medical invoices at 95%+ confidence, replacing a complex Python script with 50% faster processing, 80% fewer manual errors, and 70% cost savings.',
          'Engineered a scheduled OneDrive-to-Monday.com GraphQL API v2 upsert integration protected by an archive sanity gate, and automated dynamic Microsoft Fabric Capacity scaling via KQL alerts and Azure Logic Apps.',
          'Authored PDDs and runbooks, delivered tier-3 production support, and mentored junior and mid-level engineers on Power Platform CoE governance, DLP security, and ALM best practices.',
        ],
        stack: [
          'Power Apps',
          'Power BI',
          'Power Automate',
          'Dataverse',
          'Azure Databricks',
          'Microsoft SQL Server',
          'Azure AI Foundry',
          'AI Builder',
          'Microsoft Fabric',
          'GraphQL API v2',
          'KQL',
        ],
      },
      {
        id: 'wlu-in',
        company: 'Wilfrid Laurier University',
        brandKey: 'wilfrid-laurier',
        role: 'Power Platform Assistant (Co-op)',
        period: 'May 2025 – Aug 2025',
        employmentType: 'Co-op · Higher Education',
        summary:
          'Architected authenticated Power Pages student portals, Copilot Studio agents, Destiny One REST API pipelines, and automated registrar operations.',
        achievements: [
          'Built an authenticated Power Pages Student Dashboard enforcing custom web roles and role-based table permissions for real-time enrollment, grades, and financial statements.',
          'Developed a Live Course Catalog connecting Power Pages Cloud Flow API to the Destiny One REST API via Power Automate HTTP connectors, syncing live courses into Dataverse.',
          'Deployed Microsoft Copilot Studio agents grounded on private institutional knowledge bases and redesigned FAQ/tax pages, reducing recurrent student queries by 83.5%.',
          'Automated webhook-triggered certificate generation (saving 16 hrs/wk) and recurring REST API + Microsoft Graph outreach (saving 32 hrs/wk; up to 80% manual workload reduction).',
          'Built Canvas and Model-driven Power Apps for internal ticket tracking (used daily by 6 staff) and supported a 27,000-user platform migration under CoE governance.',
        ],
        stack: [
          'Power Pages',
          'Copilot Studio',
          'Power Automate',
          'Dataverse',
          'Power Apps',
          'REST APIs',
          'Microsoft Graph',
          'CoE Governance',
        ],
      },
      {
        id: 'accenture-in',
        company: 'Accenture Solutions Pvt. Ltd.',
        brandKey: 'accenture',
        role: 'Packaged App Development Analyst (SharePoint & Power Platform)',
        location: 'Pune, MH',
        period: 'Aug 2021 – Aug 2024',
        employmentType: 'Full-Time',
        summary:
          'Delivered enterprise Power Platform modernization, external Power Pages portals, cross-tenant SharePoint migrations, Power Automate Desktop RPA verification bots, and CI/CD ALM governance for BFSI and global clients.',
        achievements: [
          'Architected Canvas and Model-driven Power Apps, state-machine workflows, and external Power Pages portals (Liquid templates, Web APIs, RBAC) for Fortune 500 and European banking clients—cutting cycle times by 40% and manual inputs by 30%.',
          'Ensured data integrity across the complex migration of 500+ Nintex and SharePoint Designer workflows to Power Automate, improving regulatory/audit compliance by 30%.',
          'Developed an intelligent Power Automate Desktop (RPA) testing framework that autonomously navigated thousands of migrated SharePoint sites to verify UI integrity and capture error screenshots.',
          'Executed cross-tenant SharePoint Online and OneDrive migrations using PowerShell, ShareGate, and Microsoft Migration Manager with zero metadata loss, plus custom SPFx React webparts.',
          'Enforced Power Platform CoE governance, DLP compliance, and managed CI/CD ALM pipelines across Dev, Test/UAT, and Prod via Azure DevOps.',
          'Built SharePoint and Power BI migration dashboards used by 4 senior managers and 9 team leads, and led Agile/Scrum sprint delivery in Jira and Confluence.',
        ],
        stack: [
          'Power Apps',
          'Power Pages (Liquid)',
          'Power Automate',
          'Power Automate Desktop (RPA)',
          'Dataverse',
          'SharePoint Online',
          'SPFx (React)',
          'PowerShell',
          'ShareGate',
          'Azure DevOps ALM',
        ],
      },
    ],
    education: [
      {
        degree: 'Master of Applied Computing',
        institution: 'Wilfrid Laurier University',
        institutionKey: 'wilfrid-laurier',
        campusImageAlt: 'Wilfrid Laurier University campus building facade with university coat of arms',
        period: 'Sep 2024 – Dec 2025',
        focus:
          'Machine learning, institutional RAG systems, enterprise computing, and advanced parallel programming (MPI, OpenMP, CUDA GPU kernels achieving up to 144.7× speedup).',
      },
      {
        degree: 'Bachelor of Computer Engineering',
        institution: 'Pune University',
        institutionKey: 'sppu',
        campusImageAlt: 'Historic stone Main Building of Savitribai Phule Pune University',
        location: 'Pune, MH',
        period: 'Apr 2017 – May 2021',
        focus: 'Data structures, algorithms, database management systems, computer networks, and software design.',
      },
    ],
    projects: [SHARED_RAG_PROJECT, SHARED_CMS_PROJECT, INDIA_CHURN_PROJECT],
    contactHeadline: 'Hiring for Power Platform Architecture, GCC Engineering, or Azure Data & AI?',
    contactSummary:
      'Based in Pune and open to Senior Power Platform Developer, Solution Architect (PL-600), and Azure Data/AI Engineering (DP-203) roles across Pune, Bengaluru, Hyderabad, Mumbai, or Remote.',
    hiringContextNote: 'Direct Pune contact · Complete Microsoft Learn credential transcripts available on request.',
    footerLocation: 'Pune, Maharashtra · India',
  },
};
