
import type { BodyMetric } from "../../types/fitness";
import { Scale } from "lucide-react";

interface Props {
  metric: BodyMetric | null;
}

export default function BodyMetrics({ metric }: Props) {
  return (
    <article className="panel">
      <div className="section-heading">
        <div>
          <h2>Body metrics</h2>
          <p>Latest recorded measurement</p>
        </div>
        <Scale size={20} />
      </div>

      {metric ? (
        <div className="metric-display">
          <strong>
            {metric.weightKg}
            <small> kg</small>
          </strong>
          <span>BMI: {metric.bmi}</span>
        </div>
      ) : (
        <p className="empty-state">
          No body measurements recorded yet.
        </p>
      )}
    </article>
  );
}
