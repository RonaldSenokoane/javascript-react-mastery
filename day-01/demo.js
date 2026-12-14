import { evaluateLearner } from "./assessment.js";

const learner = {
  name: "Thabo",
  score: 42,
  maximumScore: 50,
  completedStages: 3,
  totalStages: 5
};

const result = evaluateLearner(learner);

console.log(result);