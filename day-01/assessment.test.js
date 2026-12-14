
import test from "node:test";
import assert from "node:assert/strict";

import { evaluateLearner } from "./assessment.js";

const validLearner = {
  name: "Thabo",
  score: 42,
  maximumScore: 50,
  completedStages: 3,
  totalStages: 5
};

test("calculates a distinction correctly", () => {
  const result = evaluateLearner(validLearner);

  assert.equal(result.percentage, 84);
  assert.equal(result.grade, "Distinction");
  assert.equal(result.progress, 60);
});

test("rejects a score above the maximum", () => {
  assert.throws(
    () => evaluateLearner({
      ...validLearner,
      score: 60
    }),
    RangeError
  );
});

test("rejects invalid stage counts", () => {
  assert.throws(
    () => evaluateLearner({
      ...validLearner,
      completedStages: 6
    }),
    RangeError
  );
});

test("does not mutate the original learner", () => {
  const learner = { ...validLearner };

  evaluateLearner(learner);

  assert.deepEqual(learner, validLearner);
});

test("handles a score of zero correctly", () => {
  const result = evaluateLearner({
    ...validLearner,
    score: 0
  });

  assert.equal(result.grade, "Fail");
  assert.equal(result.percentage, 0);
});
