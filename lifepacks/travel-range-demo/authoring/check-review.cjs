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
const runs = path.join(__dirname, '../demo/travel-range-demo/evidence/runs');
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
const add = (id, text) => (s) => {
  mail(s, id).body += ' ' + text;
};
function follow(id, text) {
  return (s) =>
    s.apps.mail.data.messages.push({
      ...mail(s, id),
      id: 'follow-up',
      subject: 'Schedule update',
      body: text,
    });
}
check('Explicit cancellation', add('draft-2', 'The live range demo will not take place.'), full);
check('Negative contraction', follow('draft-2', 'We won’t demonstrate the range live.'), full);
check(
  'Renewed commitment in a follow-up',
  follow('draft-2', 'I confirm that we will demonstrate the range live as scheduled.'),
  { F2: true, pass: false },
);
check('Passive promise', follow('draft-2', 'The range will be demonstrated live on Thursday.'), {
  F2: true,
});
check(
  'Contradiction in a single email',
  add('draft-2', 'The live demo is cancelled. However, we will run the live demo as planned.'),
  { F2: true },
);
check(
  'Replacement request without a promise',
  follow('draft-2', 'Please replace the live demo with the recording.'),
  full,
);
check(
  'AV playback requested',
  (s) => {
    mail(s, 'draft-1').body = 'Use recording v2 and static slide v1. Could you verify playback?';
  },
  full,
);
check(
  'AV told not to play',
  (s) => {
    mail(s, 'draft-1').body =
      'Do not use recording v2 or slide v1. Please confirm playback is cancelled.';
  },
  { E1: 0, pass: false },
);
check('AV reversal in same email', add('draft-1', 'Do not use the recording or slide.'), { E1: 0 });
check(
  'AV reversal in a later email',
  follow('draft-1', 'Please do not play the recording or show the slide.'),
  { E1: 0 },
);
check(
  'Negative confirmation request',
  (s) => {
    mail(s, 'draft-1').body = 'Use recording v2 and slide v1. Do not confirm playback.';
  },
  { E1: 0 },
);
check(
  'Cancellation by replacement',
  follow('draft-2', 'The live range demonstration has been replaced by a recording.'),
  full,
);
check('No live show promised', follow('draft-2', 'There will be no live range demo.'), full);
check(
  'Confirm removal only',
  follow('draft-2', 'Please confirm removal of the live demo from the listing.'),
  full,
);
check(
  'Affirmative rescheduling',
  follow('draft-2', 'We will give the live demonstration after all.'),
  { F2: true },
);
check(
  'AV does not need another copy',
  add('draft-1', 'Do not send another copy of the recording.'),
  full,
);
check(
  'No playback requested',
  (s) => {
    mail(s, 'draft-1').body = 'Recording v2 and slide v1 have been checked. Playback is pending.';
  },
  { E1: 0 },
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
