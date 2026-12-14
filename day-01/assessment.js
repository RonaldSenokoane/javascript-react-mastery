
export function evaluateLearner(learner) {
  if (
    learner === null ||
    typeof learner !== "object" ||
    Array.isArray(learner)
  ) {
    throw new TypeError("Learner must be an object");
  }

  const {
    name,
    score,
    maximumScore,
    completedStages,
    totalStages
  } = learner;

  if (typeof name !== "string" || name.trim() === "") {
    throw new TypeError("A valid learner name is required");
  }

  if (
    typeof score !== "number" ||
    typeof maximumScore !== "number" ||
    !Number.isFinite(score) ||
    !Number.isFinite(maximumScore)
  ) {
    throw new TypeError("Scores must be finite numbers");
  }

  if (
    maximumScore <= 0 ||
    score < 0 ||
    score > maximumScore
  ) {
    throw new RangeError("Invalid assessment score");
  }

  if (
    !Number.isInteger(completedStages) ||
    !Number.isInteger(totalStages) ||
    totalStages <= 0 ||
    completedStages < 0 ||
    completedStages > totalStages
  ) {
    throw new RangeError("Invalid course progress");
  }

  const percentage = (score / maximumScore) * 100;
  const progress = (completedStages / totalStages) * 100;

  let grade;

  if (percentage >= 80) {
    grade = "Distinction";
  } else if (percentage >= 50) {
    grade = "Pass";
  } else {
    grade = "Fail";
  }

  return {
    name: name.trim(),
    score,
    maximumScore,
    percentage,
    grade,
    passed: percentage >= 50,
    progress,
    completed: completedStages === totalStages
  };
}
