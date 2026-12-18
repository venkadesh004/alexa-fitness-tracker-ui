
export interface ActivityTotals {
  exerciseEntries: number;
  exerciseRepetitions: number;
  cardioSessions: number;
  cardioMinutes: number;
  gripRepetitions: number;
}

export interface BodyMetric {
  weightKg: number;
  bmi: number;
}

export interface FitnessReport {
  period: {
    from: string;
    to: string;
  };
  totals: ActivityTotals;
  latestBodyMetric: BodyMetric | null;
}
