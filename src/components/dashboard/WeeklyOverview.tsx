

import type { FitnessReport } from "../../types/fitness";
import { TrendingUp } from "lucide-react";

interface Props {
  report: FitnessReport | null;
}

export default function WeeklyOverview({ report }: Props) {
  const totals = report?.totals;

  const stats = [
    ["Exercise entries", totals?.exerciseEntries ?? 0],
    ["Cardio sessions", totals?.cardioSessions ?? 0],
    ["Cardio minutes", totals?.cardioMinutes ?? 0],
    ["Grip repetitions", totals?.gripRepetitions ?? 0],
  ];

  return (
    <article className="panel">
      <div className="section-heading">
        <div>
          <h2>Weekly activity</h2>
          <p>Your last seven days</p>
        </div>
        <TrendingUp size={20} />
      </div>

      <div className="weekly-stats">
        {stats.map(([label, value]) => (
          <div key={label}>
            <span>{label}</span>
            <strong>{value}</strong>
          </div>
        ))}
      </div>
    </article>
  );
}
