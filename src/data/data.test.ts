import test from 'node:test';
import assert from 'node:assert/strict';
import {
  personalInfo,
  certifications,
  enterpriseCaseStudies,
  technicalProjects,
  experienceData,
  educationData,
  skillCategories,
} from './resumeData';
import { architectureFlows } from './architectureFlows';

test('resumeData has valid profile and 8 active certifications', () => {
  assert.equal(personalInfo.name, 'Shubham Yadav');
  assert.equal(certifications.length, 8);
  assert.ok(certifications.some((c) => c.code === 'PL-600'));
});

test('enterpriseCaseStudies and architectureFlows have complete structure', () => {
  assert.ok(enterpriseCaseStudies.length >= 6);
  for (const study of enterpriseCaseStudies) {
    assert.ok(study.id.length > 0);
    assert.ok(study.metrics.length > 0);
    assert.ok(study.architectureHighlights.length >= 2);
  }

  assert.equal(architectureFlows.length, 3);
  for (const flow of architectureFlows) {
    assert.equal(flow.steps.length, 5);
  }
});

test('projects, experience, education, and skills are populated', () => {
  assert.equal(technicalProjects.length, 3);
  assert.equal(experienceData.length, 3);
  assert.equal(educationData.length, 2);
  assert.equal(skillCategories.length, 4);
});
