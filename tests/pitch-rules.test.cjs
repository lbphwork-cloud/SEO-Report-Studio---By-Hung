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

console.log('Pitch rule tests passed.');
