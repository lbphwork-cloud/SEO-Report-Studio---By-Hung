const assert = require('node:assert/strict');
const rules = require('../pitch-rules.js');

assert.equal(rules.ROLES.length, 8);
assert(rules.ROLES.some((role) => role.k === 'procurement' && role.dmu.includes('finance') && role.dmu.includes('gatekeeper')));

assert.deepEqual(
  rules.DMU.map((role) => role.label),
  ['Người khởi xướng', 'Người sử dụng', 'Người ảnh hưởng', 'Người ra quyết định', 'Người phê duyệt tài chính', 'Người gác cổng'],
);

assert.deepEqual(
  rules.COMPANY_TYPES.map((type) => type.label),
  ['Cơm áo gạo tiền', 'Tăng trưởng', 'Siêu lớn tư nhân', 'Giàu giỏi', 'Nhà nước'],
);
for (const type of rules.COMPANY_TYPES) {
  const months = [...type.horizon.matchAll(/\d+/g)].map((match) => Number(match[0]));
  assert(months.length >= 1);
  assert(Math.max(...months) <= 12);
}

assert.equal(rules.INDUSTRIES.length, 10);
for (const industry of rules.INDUSTRIES) {
  assert(industry.note);
  assert(industry.signals.length >= 2);
  assert(industry.priorities.length >= 2);
  assert(industry.opportunities.length >= 2);
  assert(industry.evidence.length >= 2);
  assert(industry.risks.length >= 2);
  assert(industry.questions.length >= 2);
}
assert.equal(rules.OBJECTIONS.length, 18);
assert.equal(rules.NEGOTIATION_GROUPS.length, 5);

const procurement = rules.ROLES.find((role) => role.k === 'procurement');
const survival = rules.COMPANY_TYPES.find((type) => type.k === 'survival');
const selected = rules.selectObjections({ aud: [procurement], companyType: survival, goal: 'budget' }, 7);
assert.equal(selected.length, 7);
assert(selected.some((item) => item.k === 'price_high'));
assert(selected.some((item) => item.k === 'budget_ceiling'));

const dmu = rules.buildDmuMap([procurement]);
assert(dmu.find((role) => role.k === 'finance').people.includes('Phòng mua / Thu mua'));
assert(dmu.find((role) => role.k === 'gatekeeper').people.includes('Phòng mua / Thu mua'));

assert.equal(rules.negotiationGroups({ aud: [procurement], goal: 'review' }).length, 5);
assert.equal(rules.negotiationGroups({ aud: [], goal: 'review' }).length, 0);

const ceo = rules.ROLES.find((role) => role.k === 'ceo');
const seo = rules.ROLES.find((role) => role.k === 'seo');
const finance = rules.INDUSTRIES.find((industry) => industry.k === 'finance');
const software = rules.INDUSTRIES.find((industry) => industry.k === 'software');
const growth = rules.COMPANY_TYPES.find((type) => type.k === 'growth');
const master = rules.COMPANY_TYPES.find((type) => type.k === 'seo_master');

const budgetStrategy = rules.buildStrategy({ aud: [ceo, procurement], companyType: growth, industry: finance, goal: 'budget', dur: '15', cta: '' });
const reviewStrategy = rules.buildStrategy({ aud: [ceo, seo], companyType: master, industry: software, goal: 'review', dur: '45', cta: '' });
assert.equal(budgetStrategy.primary.k, 'procurement');
assert.equal(reviewStrategy.primary.k, 'seo');
assert.notEqual(budgetStrategy.combination, reviewStrategy.combination);
assert.notDeepEqual(budgetStrategy.focus, reviewStrategy.focus);
assert.notDeepEqual(budgetStrategy.objections.map((item) => item.k), reviewStrategy.objections.map((item) => item.k));
assert(budgetStrategy.tensions.some((item) => item.includes('Phòng mua')));
assert(reviewStrategy.tensions.some((item) => item.includes('kỹ thuật')));
assert.equal(budgetStrategy.flow.reduce((sum, step) => sum + step.m, 0), 15);
assert.equal(reviewStrategy.flow.reduce((sum, step) => sum + step.m, 0), 45);
assert.equal(rules.buildFlow({ goal: 'pitch', dur: '5' }).length, 3);
assert.equal(rules.buildFlow({ goal: 'pitch', dur: '45' }).length, 6);

const customCta = rules.buildStrategy({ aud: [ceo], companyType: growth, industry: software, goal: 'pitch', dur: '15', cta: 'Duyệt workshop kỹ thuật' });
assert.equal(customCta.ask, 'Duyệt workshop kỹ thuật');

assert.deepEqual(Object.keys(rules.LEVEL_PLAYBOOKS), ['expert', 'novice', 'unknown']);
const audienceLevelPlans = [];
for (const role of rules.ROLES) {
  for (const level of Object.keys(rules.LEVEL_PLAYBOOKS)) {
    const strategy = rules.buildStrategy({ aud: [{ ...role, level }], companyType: growth, industry: software, goal: 'pitch', dur: '15', cta: '' });
    const plan = strategy.audiencePlans[0];
    audienceLevelPlans.push(`${role.k}|${level}|${plan.opening}|${plan.depth}|${plan.check}`);
    assert(strategy.audienceSummary.includes(rules.LEVEL_PLAYBOOKS[level].label));
    assert.equal(plan.level, level);
    assert(plan.opening && plan.depth && plan.proof && plan.avoid && plan.check && plan.decision);
  }
}
assert.equal(audienceLevelPlans.length, 24);
assert.equal(new Set(audienceLevelPlans).size, 24);
const expertSeo = rules.buildStrategy({ aud: [{ ...seo, level: 'expert' }], companyType: master, industry: software, goal: 'review', dur: '30', cta: '' }).audiencePlans[0];
const noviceSeo = rules.buildStrategy({ aud: [{ ...seo, level: 'novice' }], companyType: master, industry: software, goal: 'review', dur: '30', cta: '' }).audiencePlans[0];
assert.notEqual(expertSeo.opening, noviceSeo.opening);
assert.notEqual(expertSeo.depth, noviceSeo.depth);
assert.notEqual(expertSeo.check, noviceSeo.check);

const matrix = [];
for (const goal of Object.keys(rules.GOAL_RULES)) {
  for (const companyType of rules.COMPANY_TYPES) {
    for (const industry of rules.INDUSTRIES) {
      matrix.push(rules.buildStrategy({ aud: [ceo, seo, procurement], companyType, industry, goal, dur: '30', cta: '' }));
    }
  }
}
assert.equal(matrix.length, 250);
assert.equal(new Set(matrix.map((strategy) => strategy.combination)).size, 250);
assert(matrix.every((strategy) => strategy.focus.length >= 4));
assert(matrix.every((strategy) => strategy.proof.length >= 3));
assert(matrix.every((strategy) => strategy.avoid.length >= 3));
assert(matrix.every((strategy) => strategy.audiencePlans.length === 3));
assert(new Set(matrix.map((strategy) => strategy.focus.join('|'))).size >= 200);
assert(new Set(matrix.map((strategy) => strategy.objections.map((item) => item.k).join('|'))).size >= 10);

console.log('Pitch rule tests passed.');
