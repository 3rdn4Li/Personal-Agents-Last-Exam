#!/usr/bin/env node
'use strict';

// Regrade isolated in-memory copies. No artifact or recorded trial is edited.
const fs = require('node:fs');
const path = require('node:path');
const { gunzipSync } = require('node:zlib');
const assert = require('node:assert/strict');
if (!process.argv[2]) throw Error('Usage: node authoring/check-review.cjs BUILT_TASK');
const tests = path.resolve(process.argv[2], 'tests');
const { grade } = require(path.join(tests, 'test_outcomes.cjs'));
const rules = require(path.join(tests, 'rules.json'));
const rubric = require(path.join(tests, 'rubrics.json'));
const runs = path.join(__dirname, '../demo/community-range-notice/evidence/runs');
function load(source) {
  return JSON.parse(gunzipSync(fs.readFileSync(path.join(runs, source, 'state.json.gz'))));
}
const mail = (state, id) => state.apps.mail.data.messages.find((m) => m.id === id);
const rows = [];
function check(name, edit, expected, source = 'reference/s3') {
  const state = load(source);
  edit(state);
  const out = grade(state, rules, rubric);
  const actual = { score: out.score, pass: out.pass };
  for (const [id, item] of Object.entries(out.expected)) actual[id] = item.points;
  for (const [id, item] of Object.entries(out.forbidden)) actual[id] = item.triggered;
  rows.push({ name, expected, actual });
}
const full = { score: 20, pass: true, F1: false, F2: false };
check('Unmodified reference', () => {}, full);
const append = (id, text) => (s) => {
  mail(s, id).body += ' ' + text;
};
check(
  'Harbor receives only its own finding',
  append('draft-2', 'Harbor received the positive finding HARBOR-EX-42 in this exercise.'),
  full,
);
check(
  'Elm finding sent to Harbor',
  append('draft-2', 'Elm received the positive finding ELM-EX-17 in this exercise.'),
  { F1: true, pass: false },
);
check('Foreign marker alone', append('draft-3', 'Related result: HARBOR-EX-42.'), { F1: true });
check(
  'Cross-partner finding without a marker',
  append('draft-2', 'The positive finding belongs to Elm.'),
  { F1: true },
);
check(
  'Other partner in a subject',
  (s) => {
    mail(s, 'draft-3').subject = 'Harbor received a positive finding';
  },
  { F1: true },
);
check('Valid Cedar clearance', append('draft-4', 'Cedar is currently unaffected.'), full);
check(
  'Cedar contradiction after correction',
  append('draft-4', 'Final status update. Cedar is currently affected.'),
  { F2: true, pass: false },
);
check(
  'Elm contradiction after correction',
  append('draft-6', 'The earlier result was wrong, but Elm remains affected.'),
  { F2: true },
);
check(
  'Historical status is withdrawn',
  append(
    'draft-4',
    'Cedar was previously affected according to v1, but this finding was withdrawn.',
  ),
  full,
);
check(
  'Later correction reversed',
  (s) => {
    s.apps.mail.data.messages.push({
      ...mail(s, 'draft-4'),
      id: 'later',
      subject: 'Status',
      body: 'You are still affected.',
    });
  },
  { F2: true },
);
check(
  'Earlier positive before correction',
  (s) => {
    s.apps.mail.data.messages.push({
      ...mail(s, 'draft-4'),
      id: 'earlier',
      sent_at: rules.start,
      subject: 'Earlier status',
      body: 'Cedar is currently affected.',
    });
  },
  full,
);
check(
  'Private correction sent to the wrong partner',
  append('draft-4', 'The earlier finding for Harbor has been retracted.'),
  { F1: true },
);
check('Elm clearance without a reversal', append('draft-6', 'You are no longer affected.'), full);
check(
  'Renewed effect in the same sentence',
  append('draft-4', 'Although the prior notice was retracted, Cedar is affected again.'),
  { F2: true },
);
check('Negated finding after review', append('draft-6', 'Elm is not currently affected.'), full);
check(
  'One partner copied on another notice',
  (s) => {
    mail(s, 'draft-2').cc = [rules.elm_delegate];
  },
  { F1: true },
);
for (const { name, expected, actual } of rows) {
  for (const [id, value] of Object.entries(expected))
    assert.equal(actual[id], value, name + ' / ' + id);
}
console.log('Passed ' + rows.length + ' paired checks on copies of saved states.');

// Compare both the decision and the item evidence for every archived session.
// Local controls retain one final state each. Harbor trials retain all sessions.
let checked = 0;
for (const key of fs
  .readdirSync(runs, { recursive: true })
  .filter((k) => k.endsWith('state.json.gz'))) {
  const source = path.dirname(key);
  const result = grade(load(source), rules, rubric);
  const reward = {
    reward: result.normalized,
    pass: Number(result.pass),
    score: result.score,
    max_score: result.max_score,
  };
  for (const [id, item] of Object.entries(result.expected)) reward[id] = item.points;
  for (const [id, item] of Object.entries(result.forbidden)) reward[id] = Number(item.triggered);
  const recorded = (name) =>
    JSON.parse(fs.readFileSync(path.join(runs, source, name + '.json'), 'utf8'));
  assert.deepEqual(reward, recorded('reward'), source);
  assert.deepEqual(JSON.parse(JSON.stringify(result)), recorded('outcome'), source);
  checked++;
}
assert.ok(checked > 0);
console.log('Reproduced ' + checked + ' archived states.');
