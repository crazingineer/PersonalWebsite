import { ArchitectureFlow } from '../types';

export const ARCHITECTURE_FLOWS: ArchitectureFlow[] = [
  {
    id: 'medical-review-orchestrator',
    shortTitle: 'Medical Review AI',
    title: 'Clinical Vitals AI Orchestrator & Update-Only Persistence',
    context:
      'Decoupled orchestration connecting Azure Databricks clinical tables, custom AI Builder prompts, strict update-only Azure SQL persistence, and asynchronous Power BI dataset refreshes.',
    outcome: '60% faster clinical data evaluation with zero orphan records',
    constraintTitle: 'Hard Architectural Constraint: Update-Only SQL Gate',
    constraintDetail:
      'The orchestrator runs a GetItems_V2 filter on record_id and permits only PatchItem_V2 updates. PostItem_V2 inserts are intentionally absent so upstream sync races can never create orphaned clinical rows.',
    steps: [
      {
        id: 'med-1',
        layer: 'Data',
        component: 'Azure Databricks Warehouse',
        action: 'Extract New & Changed clinical visits',
        detail:
          'Executes a direct warehouse query pulling participant vitals (height, weight, BMI, systolic/diastolic/mean arterial BP) alongside percentage-change deltas from prior visits where row_status is New or Changed.',
        output: 'Filtered clinical delta result set',
        technicalArtifact:
          "SELECT record_id, participant_id, derived_bmi_in_kg_per_m2, pct_change_weight_from_prev_visit, row_status\nFROM clinical_curated.vs_current_clinical_data\nWHERE row_status IN ('New', 'Changed');",
      },
      {
        id: 'med-2',
        layer: 'Orchestration',
        component: 'Power Automate Bifurcation',
        action: 'Split absolute vs. delta evaluation streams',
        detail:
          'Uses Filter Array actions to route New visits into absolute-value payloads and Changed visits into delta-enriched payloads, normalizing missing metrics with @coalesce(..., "N/A") so downstream prompts remain deterministic.',
        output: 'Normalized New and Changed JSON payloads',
      },
      {
        id: 'med-3',
        layer: 'AI',
        component: 'AI Builder Custom Reviewer Prompt',
        action: 'Separate data-quality checks from clinical risks',
        detail:
          'Custom clinical prompt returns two strictly separated fields: dm_query (missing values, physiological impossibilities) and medical_query (critical health variance such as >10% weight shifts or major BP deltas), validated via ParseJson.',
        output: 'Schema-validated { dm_query, medical_query }',
      },
      {
        id: 'med-4',
        layer: 'Governance',
        component: 'Azure SQL Update-Only Gate',
        action: 'Lookup-verified PatchItem_V2 write',
        detail:
          'Queries Azure SQL with $filter="record_id eq \'<id>\'". Only matched records receive PatchItem_V2 updates; unmatched IDs are safely skipped rather than inserted.',
        output: 'Zero-orphan clinical table update',
      },
      {
        id: 'med-5',
        layer: 'Interface',
        component: 'Power BI Async Refresh & Canvas UI',
        action: '429-safe refresh trigger + requestId polling',
        detail:
          'Invokes POST /datasets/{id}/refreshes inside a Do-Until retry loop handling HTTP 429 throttling (5s backoff, up to 60 retries), then polls /refreshes by matching the response requestId until status transitions from Unknown.',
        output: 'Refreshed Power BI report with embedded Canvas confirmation',
      },
    ],
  },
  {
    id: 'ract-batch-pipeline',
    shortTitle: 'RACT Batch & FinOps',
    title: 'High-Throughput Risk Classification & Dynamic Fabric Scaling',
    context:
      'Parallelized batch architecture classifying thousands of unstructured business risk descriptions without Power Automate timeouts, table locks, or idle Fabric compute waste.',
    outcome: '15+ hours saved weekly · ~20x batch concurrency · Automated Fabric scaling',
    constraintTitle: 'Hard Architectural Constraint: Non-Locking Atomic Merge',
    constraintDetail:
      'Instead of calling row-by-row database update connectors inside a loop, evaluated batch outputs are compacted into a single VALUES matrix and applied via Databricks MERGE INTO with no INSERT branch.',
    steps: [
      {
        id: 'ract-1',
        layer: 'Data',
        component: 'Unclassified Risk Store',
        action: 'Pull raw operational risk descriptions',
        detail:
          'Reads pending free-text business risk statements requiring standardized Risk Assessment and Categorization Tool (RACT) taxonomy assignment.',
        output: 'Bulk array of unclassified risk rows',
      },
      {
        id: 'ract-2',
        layer: 'Orchestration',
        component: 'Dynamic 100-Item Chunking',
        action: 'Partition array into bounded batches',
        detail:
          'Splits large warehouse responses into predictable 100-item chunks using native Power Automate expressions to prevent memory spikes and connector payload limits.',
        output: 'Matrix of 100-record sub-arrays',
        technicalArtifact:
          "@chunk(outputs('Execute_a_SQL_statement')?['body/result/data_array'], 100)",
      },
      {
        id: 'ract-3',
        layer: 'AI',
        component: '20-Thread Parallel AI Builder Pool',
        action: 'Concurrent taxonomy classification',
        detail:
          'Configures Apply-to-Each concurrency (repetitions: 20) so 20 worker threads classify risk chunks simultaneously and map category/type pairs.',
        output: 'Classified risk taxonomy tuples',
      },
      {
        id: 'ract-4',
        layer: 'Data',
        component: 'Databricks Atomic MERGE INTO',
        action: 'Single-statement bulk update without table locks',
        detail:
          'Uses Select and Join to build an inline VALUES set and commits updates atomically via MERGE INTO ... WHEN MATCHED THEN UPDATE, avoiding lock contention.',
        output: 'Atomic warehouse update committed',
        technicalArtifact:
          "MERGE INTO risk_curated.pdc_risk_ai_category AS target\nUSING (SELECT * FROM VALUES @{body('Join')} AS src(id, category, type))\nON target.ID = src.id\nWHEN MATCHED THEN UPDATE SET risk_category_AI = src.category, risk_category_type_AI = src.type;",
      },
      {
        id: 'ract-5',
        layer: 'Governance',
        component: 'KQL Alerts + Logic Apps FinOps Scaler',
        action: 'Scale Microsoft Fabric capacity on demand',
        detail:
          'Monitors pipeline telemetry with KQL log alerts; Azure Logic Apps automatically scale Fabric compute up for active batch windows and pause idle capacity afterward.',
        output: 'Reduced idle cloud compute spend',
      },
    ],
  },
  {
    id: 'ai-foundry-audit-poc',
    shortTitle: 'AI Foundry Audit',
    title: 'Azure AI Foundry Contract-to-Invoice Discrepancy Audit',
    context:
      'Independent Proof of Concept replacing a fragile custom Python parsing script with a supervised Content Understanding analyzer for medical invoice compliance.',
    outcome: '95%+ extraction confidence · 50% faster audits · 70% lower cost',
    constraintTitle: 'Hard Architectural Constraint: Supervised Domain Taxonomy',
    constraintDetail:
      'Rather than relying on uncalibrated zero-shot extraction, the model was trained on a manually annotated ground-truth corpus of 20 vendor contracts and 50 paired medical invoices.',
    steps: [
      {
        id: 'fnd-1',
        layer: 'Data',
        component: 'Paired Legal & Billing Corpus',
        action: 'Ingest contracts & vendor medical invoices',
        detail:
          'Accepts multi-page Master Service Agreements alongside incoming vendor medical invoices with varying layouts, procedure tables, and rate schedules.',
        output: 'Paired contract + invoice document bundle',
      },
      {
        id: 'fnd-2',
        layer: 'AI',
        component: 'Ground-Truth Taxonomy Labeling',
        action: 'Train custom Content Understanding schema',
        detail:
          'Supervised annotation across 20 contracts and 50 invoices defines explicit fields for procedure codes, contracted rate caps, deliverables, and line-item totals.',
        output: 'Domain-calibrated Azure AI Foundry analyzer',
      },
      {
        id: 'fnd-3',
        layer: 'AI',
        component: 'Structured Field Extraction',
        action: 'Extract line items with confidence scoring',
        detail:
          'Processes new invoice/contract pairs and outputs structured JSON with per-field confidence scores consistently exceeding 95%.',
        output: 'High-confidence structured billing schema',
      },
      {
        id: 'fnd-4',
        layer: 'Orchestration',
        component: 'Power Automate Cross-Reference Engine',
        action: 'Compare billed charges against contract terms',
        detail:
          'Programmatically evaluates extracted invoice procedure pricing against governing contract caps, isolating overcharges and term mismatches.',
        output: 'Automated discrepancy audit report',
      },
      {
        id: 'fnd-5',
        layer: 'Governance',
        component: 'Audit Review & Legacy Script Retirement',
        action: 'Replace complex Python parser with managed AI',
        detail:
          'Delivered 50% faster processing turnaround and 70% cost reduction while removing the maintenance burden of layout-sensitive Python scripts.',
        output: 'Audited payout exceptions ready for finance sign-off',
      },
    ],
  },
];
