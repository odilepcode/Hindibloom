/**
 * SM-2 Spaced Repetition Algorithm
 * Variant adapted for HindiBloom learning
 */

export type QualityScore = 0 | 1 | 2 | 3 | 4 | 5;

export interface SMState {
  ease: number; // Easiness factor (1.3 to 5.0)
  interval: number; // Days until next review
  repetitions: number; // Number of successful repetitions
  lapses: number; // Number of times answered incorrectly
}

/**
 * Calculate next SM-2 state based on quality score (0-5)
 * Quality scale:
 * 0 = again (complete blackout)
 * 1 = again (serious difficulty)
 * 2 = again (difficulty, correct response after hesitation)
 * 3 = good (correct after longer pause)
 * 4 = easy (correct after slight hesitation)
 * 5 = easy (instant correct response)
 */
export function calculateNextSMState(
  current: SMState,
  qualityScore: QualityScore
): SMState {
  let newEase = current.ease;
  let newInterval: number;
  let newRepetitions = current.repetitions;
  let newLapses = current.lapses;

  // Update ease factor based on quality
  newEase = Math.max(
    1.3,
    Math.min(
      5.0,
      current.ease + 0.1 - (5 - qualityScore) * (0.08 + (5 - qualityScore) * 0.02)
    )
  );

  if (qualityScore < 3) {
    // Answer was incorrect - reset progression
    newRepetitions = 0;
    newLapses = current.lapses + 1;
    newInterval = 1; // Review again tomorrow
  } else {
    // Answer was correct - increase interval
    newRepetitions = current.repetitions + 1;

    if (newRepetitions === 1) {
      newInterval = 1; // 1 day
    } else if (newRepetitions === 2) {
      newInterval = 3; // 3 days
    } else {
      // Subsequent reviews: multiply by ease factor
      newInterval = Math.round(current.interval * newEase);
    }
  }

  return {
    ease: newEase,
    interval: newInterval,
    repetitions: newRepetitions,
    lapses: newLapses,
  };
}

/**
 * Convert quality response to SM-2 quality score
 */
export function mapResponseToQuality(
  response: "again" | "hard" | "good" | "easy",
): QualityScore {
  const mapping = {
    again: 0 as QualityScore,
    hard: 2 as QualityScore,
    good: 4 as QualityScore,
    easy: 5 as QualityScore,
  };
  return mapping[response];
}

/**
 * Calculate when an item should next be reviewed
 */
export function calculateNextDueDate(interval: number): Date {
  const date = new Date();
  date.setDate(date.getDate() + interval);
  return date;
}
