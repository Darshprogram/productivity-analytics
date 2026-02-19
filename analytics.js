export function calculateScore(log) {
  const score =
    (log.tasksCompleted * 10) +
    (log.focusMinutes / 5) +
    (log.habitConsistency * 50) -
    (log.highPriorityMissed * 15);

  return Math.max(0, Math.min(150, score));
}

export function calculateWeeklyAverage(scores) {
  return scores.reduce((sum, s) => sum + s, 0) / scores.length;
}

export function calculateImprovement(scores) {
  const first = scores[0];
  const last = scores[scores.length - 1];
  return ((last - first) / first) * 100;
}

export function getBestDay(logs, scores) {
  let maxIndex = 0;
  scores.forEach((score, i) => {
    if (score > scores[maxIndex]) maxIndex = i;
  });
  return { log: logs[maxIndex], score: scores[maxIndex] };
}

export function getWorstDay(logs, scores) {
  let minIndex = 0;
  scores.forEach((score, i) => {
    if (score < scores[minIndex]) minIndex = i;
  });
  return { log: logs[minIndex], score: scores[minIndex] };
}

export function getDisciplineRating(avgScore) {
  if (avgScore >= 120) return "Elite";
  if (avgScore >= 90) return "Strong";
  if (avgScore >= 60) return "Average";
  return "Poor";
}
