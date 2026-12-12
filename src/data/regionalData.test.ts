import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  CASE_STUDIES,
  REGIONAL_PROFILES,
  SHARED_CERTIFICATIONS,
  SHARED_SKILL_GROUPS,
} from './regionalData';
import { ARCHITECTURE_FLOWS } from './architectureFlows';

const PUBLIC_DIR = path.resolve(process.cwd(), 'public');

function resolvePublicAsset(relativePath: string): string {
  const cleaned = relativePath.replace(/^\.\//, '').replace(/^\//, '');
  return path.join(PUBLIC_DIR, cleaned);
}

test('Canada edition contains zero Indian locations or Indian contact information', () => {
  const serialized = JSON.stringify(REGIONAL_PROFILES.CA);
  assert.doesNotMatch(
    serialized,
    /pune|maharashtra|bengaluru|hyderabad|mumbai|india|\+91|72760/i,
    'Canada profile must not leak Indian cities, country name, or phone number',
  );
  assert.doesNotMatch(serialized, /\bMH\b/, 'Canada profile must not leak MH state code');
  assert.equal(REGIONAL_PROFILES.CA.phoneDisplay, '+1 (289) 890-3999');
  assert.equal(REGIONAL_PROFILES.CA.locationLabel, 'Waterloo, Ontario');
  assert.equal(REGIONAL_PROFILES.CA.showPortrait, false);
});

test('India edition contains zero Canadian locations or Canadian contact information', () => {
  const serialized = JSON.stringify(REGIONAL_PROFILES.IN);
  assert.doesNotMatch(
    serialized,
    /waterloo|ontario|canada|\+1\s*\(289\)|289890/i,
    'India profile must not leak Canadian cities, country name, or phone number',
  );
  assert.doesNotMatch(serialized, /\bON\b/, 'India profile must not leak ON province code');
  assert.equal(REGIONAL_PROFILES.IN.phoneDisplay, '+91 72760 85461');
  assert.equal(REGIONAL_PROFILES.IN.locationLabel, 'Pune, Maharashtra');
  assert.equal(REGIONAL_PROFILES.IN.showPortrait, true);
});

test('shared case studies and architecture flows contain no cross-region contact leakage', () => {
  const sharedSerialized = JSON.stringify({
    CASE_STUDIES,
    ARCHITECTURE_FLOWS,
    SHARED_CERTIFICATIONS,
    SHARED_SKILL_GROUPS,
  });
  assert.doesNotMatch(sharedSerialized, /pune|waterloo|\+91|\+1\s*\(289\)|72760|289890/i);
});

test('both regional resume PDFs exist in public/ and any configured portrait exists', () => {
  const caPdf = resolvePublicAsset(REGIONAL_PROFILES.CA.resumePdfPath);
  const inPdf = resolvePublicAsset(REGIONAL_PROFILES.IN.resumePdfPath);
  assert.ok(fs.existsSync(caPdf), `Missing Canada resume PDF at ${caPdf}`);
  assert.ok(fs.existsSync(inPdf), `Missing India resume PDF at ${inPdf}`);
  assert.notEqual(caPdf, inPdf, 'Canada and India editions must serve distinct tailored resume PDFs');

  if (REGIONAL_PROFILES.IN.portraitSrc) {
    const portraitPath = resolvePublicAsset(REGIONAL_PROFILES.IN.portraitSrc);
    assert.ok(fs.existsSync(portraitPath), `Missing India portrait asset at ${portraitPath}`);
  }
});

test('core portfolio datasets meet completeness, scrollytelling, and exclusion invariants', () => {
  assert.equal(SHARED_CERTIFICATIONS.length, 9);
  assert.ok(
    SHARED_CERTIFICATIONS.some((c) => c.code === 'DP-203'),
    'DP-203 Azure Data Engineer Associate must be present',
  );
  assert.equal(CASE_STUDIES.length, 6);
  assert.equal(ARCHITECTURE_FLOWS.length, 4);

  for (const study of CASE_STUDIES) {
    assert.ok(study.adr.decision.length > 20, `Case study ${study.id} needs ADR decision`);
    assert.ok(study.adr.tradeoff.length > 20, `Case study ${study.id} needs ADR trade-off`);
    assert.ok(study.metrics.length >= 3, `Case study ${study.id} needs at least 3 metrics`);
    assert.ok(study.roleLenses.length >= 1, `Case study ${study.id} must specify roleLenses`);
    if (study.architectureFlowId) {
      assert.ok(
        ARCHITECTURE_FLOWS.some((f) => f.id === study.architectureFlowId),
        `Case study ${study.id} references unknown architecture flow ${study.architectureFlowId}`,
      );
    }
  }

  for (const flow of ARCHITECTURE_FLOWS) {
    assert.equal(flow.steps.length, 5, `Flow ${flow.id} should have 5 clear pipeline stages`);
    assert.ok(flow.constraintTitle && flow.constraintDetail);
    for (const step of flow.steps) {
      assert.ok(step.storyTitle.length > 10, `Step ${step.id} needs plain-English storyTitle`);
      assert.ok(step.narrative.length > 30, `Step ${step.id} needs plain-English narrative`);
      assert.ok(step.businessImpact.length > 10, `Step ${step.id} needs businessImpact`);
    }
  }

  // Canada emphasizes concise quality (2 projects); India includes ML Churn project (3 projects)
  assert.equal(REGIONAL_PROFILES.CA.projects.length, 2);
  assert.equal(REGIONAL_PROFILES.IN.projects.length, 3);
});

test('all portfolio data strictly excludes unverified credentials, NDA hostnames, client names, and private PII', () => {
  const everything = JSON.stringify({
    REGIONAL_PROFILES,
    CASE_STUDIES,
    ARCHITECTURE_FLOWS,
    SHARED_CERTIFICATIONS,
    SHARED_SKILL_GROUPS,
  });

  // Explicit user exclusions (user confirmed they do NOT hold these)
  assert.doesNotMatch(everything, /uipath/i, 'Must never claim UiPath experience');
  assert.doesNotMatch(everything, /six\s*sigma/i, 'Must never claim Lean Six Sigma certification');

  // Strict NDA / PII hygiene
  assert.doesNotMatch(
    everything,
    /bisql03|nclmwnpdbs|aon\s+canada|\baon\b|245806260|pte004657850|kpipartners\.com|mylaurier\.ca/i,
    'Must never leak internal hostnames, client names, student/test IDs, or private emails',
  );
});
