
import { useCallback, useEffect, useState } from "react";
import {
  Scale,
  CheckCircle,
  Loader2,
  RefreshCw,
  TrendingDown,
} from "lucide-react";

import { api } from "../services/api";
import DashboardLayout from "../components/layout/DashboardLayout";

interface BodyMetric {
  _id: string;
  weightKg: number;
  heightCm: number;
  bmi: number;
  measuredAt: string;
}

export default function BodyMetrics() {
  const [weight, setWeight] = useState(90);
  const [metrics, setMetrics] = useState<BodyMetric[]>([]);
  const [loading, setLoading] = useState(false);
  const [historyLoading, setHistoryLoading] = useState(true);
  const [error, setError] = useState("");
  const [historyError, setHistoryError] = useState("");
  const [success, setSuccess] = useState("");

  const heightCm = 170;

  const bmi =
    weight > 0
      ? Number((weight / Math.pow(heightCm / 100, 2)).toFixed(1))
      : 0;

  const loadMetrics = useCallback(async () => {
    setHistoryLoading(true);
    setHistoryError("");

    try {
      const response = await api.get<BodyMetric[]>("/metrics");

      const records = [...response.data].sort(
        (a, b) =>
          new Date(b.measuredAt).getTime() -
          new Date(a.measuredAt).getTime()
      );

      setMetrics(records);

      if (records.length > 0) {
        setWeight(records[0].weightKg);
      }
    } catch (err) {
      console.error("Unable to load body metrics:", err);
      setHistoryError("Unable to load measurement history.");
    } finally {
      setHistoryLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadMetrics();
  }, [loadMetrics]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      await api.post("/metrics/weight", {
        weightKg: weight,
      });

      setSuccess("Weight measurement saved successfully!");
      await loadMetrics();
    } catch (err) {
      console.error("Weight logging failed:", err);
      setError("Unable to save weight measurement.");
    } finally {
      setLoading(false);
    }
  }

  // Oldest measurement first for chronological chart rendering.
  const chartData = [...metrics].reverse();

  // SVG chart coordinates.
  const chartWidth = 700;
  const chartHeight = 260;

  const chartPadding = {
    left: 55,
    right: 35,
    top: 35,
    bottom: 45,
  };

  const chartValues = chartData.map((item) => item.weightKg);

  const minWeight =
    chartValues.length > 0 ? Math.min(...chartValues) - 1 : 0;

  const maxWeight =
    chartValues.length > 0 ? Math.max(...chartValues) + 1 : 100;

  const chartPoints = chartData.map((item, index) => {
    const x =
      chartData.length === 1
        ? chartWidth / 2
        : chartPadding.left +
          (index * (chartWidth - chartPadding.left - chartPadding.right)) /
            (chartData.length - 1);

    const y =
      chartPadding.top +
      ((maxWeight - item.weightKg) / (maxWeight - minWeight)) *
        (chartHeight - chartPadding.top - chartPadding.bottom);

    return {
      id: item._id,
      x,
      y,
      weight: item.weightKg,
      date: new Date(item.measuredAt).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
      }),
    };
  });

  const chartLine = chartPoints
    .map((point) => `${point.x},${point.y}`)
    .join(" ");

  const latest = metrics[0];

  return (
    <DashboardLayout>
      <section className="page-intro">
        <div>
          <div className="eyebrow">
            FITNESS TRACKING / BODY METRICS
          </div>
          <h2>Body metrics</h2>
          <p>Track your weight and monitor long-term progress.</p>
        </div>
        <Scale size={36} />
      </section>

      <div className="workout-grid">
        <section className="panel workout-form-panel">
          <div className="section-heading">
            <div>
              <h2>Record weight</h2>
              <p>Enter your latest measurement</p>
            </div>
          </div>

          <form className="workout-form" onSubmit={handleSubmit}>
            <label>
              Weight (kg)
              <input
                type="number"
                min="20"
                max="300"
                step="0.1"
                value={weight}
                onChange={(e) => setWeight(Number(e.target.value))}
                required
              />
            </label>

            <div className="metric-summary">
              <div>
                <span>Height</span>
                <strong>{heightCm} cm</strong>
              </div>

              <div>
                <span>Calculated BMI</span>
                <strong>{bmi}</strong>
              </div>
            </div>

            <button
              type="submit"
              className="primary-button"
              disabled={loading || weight <= 0}
            >
              {loading ? (
                <>
                  <Loader2 size={18} className="spin" />
                  Saving...
                </>
              ) : (
                "Save measurement"
              )}
            </button>
          </form>

          {error && <div className="error">{error}</div>}

          {success && (
            <div className="success-message">
              <CheckCircle size={20} />
              <div>
                <strong>{success}</strong>
                <p>Your measurement has been added to your history.</p>
              </div>
            </div>
          )}
        </section>

        <section className="panel workout-preview">
          <div className="section-heading">
            <div>
              <h2>Latest measurement</h2>
              <p>Your most recent weight</p>
            </div>
            <TrendingDown size={20} />
          </div>

          {latest ? (
            <div className="metric-display">
              <strong>
                {latest.weightKg}
                <small> kg</small>
              </strong>

              <span>BMI: {latest.bmi}</span>

              <span>
                Measured{" "}
                {new Date(latest.measuredAt).toLocaleDateString("en-IN")}
              </span>
            </div>
          ) : (
            <p className="empty-state">
              No measurements recorded.
            </p>
          )}
        </section>
      </div>

      <section className="panel metrics-chart-panel">
        <div className="section-heading">
          <div>
            <h2>Weight history</h2>
            <p>Changes over recorded measurements</p>
          </div>

          <button
            className="icon-button"
            onClick={() => void loadMetrics()}
            disabled={historyLoading}
            aria-label="Refresh weight history"
          >
            <RefreshCw
              size={17}
              className={historyLoading ? "spin" : ""}
            />
          </button>
        </div>

        {historyError && (
          <div className="error">{historyError}</div>
        )}

        {historyLoading ? (
          <div className="history-empty">
            <Loader2 size={22} className="spin" />
            <span>Loading weight history...</span>
          </div>
        ) : metrics.length === 0 ? (
          <div className="history-empty">
            <Scale size={28} />
            <strong>No weight records yet</strong>
            <span>Your measurements will appear here.</span>
          </div>
        ) : (
          <>
            <div className="metrics-chart">
              <svg
                viewBox={`0 0 ${chartWidth} ${chartHeight}`}
                preserveAspectRatio="xMidYMid meet"
                role="img"
                aria-label="Weight history chart"
              >
                {[0, 1, 2, 3].map((index) => {
                  const y =
                    chartPadding.top +
                    (index *
                      (chartHeight -
                        chartPadding.top -
                        chartPadding.bottom)) /
                      3;

                  return (
                    <line
                      key={index}
                      x1={chartPadding.left}
                      y1={y}
                      x2={chartWidth - chartPadding.right}
                      y2={y}
                      stroke="#30333d"
                      strokeDasharray="4 5"
                    />
                  );
                })}

                {chartPoints.length > 1 && (
                  <polyline
                    points={chartLine}
                    fill="none"
                    stroke="#75dfb0"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                )}

                {chartPoints.map((point) => (
                  <g key={point.id}>
                    <circle
                      cx={point.x}
                      cy={point.y}
                      r="6"
                      fill="#75dfb0"
                      stroke="#191b23"
                      strokeWidth="3"
                    />

                    <text
                      x={point.x}
                      y={point.y - 15}
                      fill="#ffffff"
                      fontSize="12"
                      textAnchor="middle"
                    >
                      {point.weight} kg
                    </text>

                    <text
                      x={point.x}
                      y={chartHeight - 12}
                      fill="#9296a3"
                      fontSize="11"
                      textAnchor="middle"
                    >
                      {point.date}
                    </text>
                  </g>
                ))}
              </svg>
            </div>

            <div className="chart-legend">
              <span className="chart-legend-dot" />
              Weight (kg)
            </div>
          </>
        )}
      </section>

      <section className="panel history-panel">
        <div className="section-heading">
          <div>
            <h2>Measurement history</h2>
            <p>{metrics.length} recorded measurements</p>
          </div>
        </div>

        {historyLoading ? (
          <div className="history-empty">Loading...</div>
        ) : (
          <div className="history-list">
            {metrics.map((metric) => (
              <article className="history-item" key={metric._id}>
                <div className="history-icon">
                  <Scale size={20} />
                </div>

                <div className="history-info">
                  <strong>{metric.weightKg} kg</strong>
                  <span>BMI: {metric.bmi}</span>
                </div>

                <div className="history-time">
                  {new Date(metric.measuredAt).toLocaleDateString("en-IN")}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </DashboardLayout>
  );
}
