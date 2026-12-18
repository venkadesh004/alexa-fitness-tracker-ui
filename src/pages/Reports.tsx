
import { useCallback, useEffect, useState } from "react";
import {
  Activity,
  Dumbbell,
  Footprints,
  Hand,
  Scale,
  RefreshCw,
  Loader2,
  TrendingUp,
  CalendarDays,
} from "lucide-react";

import { api } from "../services/api";
import DashboardLayout from "../components/layout/DashboardLayout";

interface Report {
  period: {
    from: string;
    to: string;
  };
  totals: {
    exerciseEntries: number;
    exerciseRepetitions: number;
    cardioSessions: number;
    cardioMinutes: number;
    gripRepetitions: number;
  };
  latestBodyMetric: {
    weightKg: number;
    bmi: number;
  } | null;
}

interface BodyMetric {
  _id: string;
  weightKg: number;
  bmi: number;
  measuredAt: string;
}

type Period = "daily" | "weekly";

export default function Reports() {
  const [period, setPeriod] = useState<Period>("weekly");
  const [report, setReport] = useState<Report | null>(null);
  const [metrics, setMetrics] = useState<BodyMetric[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadReports = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const [reportResponse, metricsResponse] = await Promise.all([
        api.get<Report>(`/reports/${period}`),
        api.get<BodyMetric[]>("/metrics"),
      ]);

      setReport(reportResponse.data);

      const sortedMetrics = [...metricsResponse.data].sort(
        (a, b) =>
          new Date(a.measuredAt).getTime() -
          new Date(b.measuredAt).getTime()
      );

      setMetrics(sortedMetrics);
    } catch (err) {
      console.error("Unable to load reports:", err);
      setError("Unable to load reports. Please check the backend.");
    } finally {
      setLoading(false);
    }
  }, [period]);

  useEffect(() => {
    void loadReports();
  }, [loadReports]);

  const latestMetric = metrics[metrics.length - 1];
  const firstMetric = metrics[0];

  const weightChange =
    firstMetric && latestMetric
      ? Number((latestMetric.weightKg - firstMetric.weightKg).toFixed(1))
      : null;

  function formatDate(date: string) {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  }

  if (loading && !report) {
    return (
      <DashboardLayout>
        <div className="history-empty">
          <Loader2 size={24} className="spin" />
          Loading reports...
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <section className="page-intro">
        <div>
          <div className="eyebrow">ATHENA FITNESS / ANALYTICS</div>
          <h2>Fitness reports</h2>
          <p>Understand your activity and track your progress.</p>
        </div>
        <Activity size={36} />
      </section>

      <section className="panel reports-period-panel">
        <div>
          <h2>Activity overview</h2>
          <p>Choose the reporting period</p>
        </div>

        <div className="period-switch">
          <button
            className={period === "daily" ? "selected" : ""}
            onClick={() => setPeriod("daily")}
          >
            Daily
          </button>

          <button
            className={period === "weekly" ? "selected" : ""}
            onClick={() => setPeriod("weekly")}
          >
            Weekly
          </button>
        </div>
      </section>

      {error && <div className="error">{error}</div>}

      {report && (
        <>
          <div className="report-period-caption">
            <CalendarDays size={15} />
            <span>
              {formatDate(report.period.from)} –{" "}
              {formatDate(report.period.to)}
            </span>

            <button
              className="icon-button"
              onClick={() => void loadReports()}
              disabled={loading}
              aria-label="Refresh reports"
            >
              <RefreshCw
                size={16}
                className={loading ? "spin" : ""}
              />
            </button>
          </div>

          <section className="report-stat-grid">
            <article className="panel report-stat-card">
              <Dumbbell size={20} />
              <span>Strength entries</span>
              <strong>{report.totals.exerciseEntries}</strong>
              <small>Recorded exercises</small>
            </article>

            <article className="panel report-stat-card">
              <Activity size={20} />
              <span>Strength repetitions</span>
              <strong>{report.totals.exerciseRepetitions}</strong>
              <small>Total repetitions</small>
            </article>

            <article className="panel report-stat-card">
              <Footprints size={20} />
              <span>Cardio duration</span>
              <strong>{report.totals.cardioMinutes}</strong>
              <small>Minutes</small>
            </article>

            <article className="panel report-stat-card">
              <Hand size={20} />
              <span>Grip repetitions</span>
              <strong>{report.totals.gripRepetitions}</strong>
              <small>Total repetitions</small>
            </article>
          </section>

          <div className="reports-grid">
            <section className="panel">
              <div className="section-heading">
                <div>
                  <h2>Activity breakdown</h2>
                  <p>Your recorded training</p>
                </div>
                <TrendingUp size={20} />
              </div>

              <div className="report-breakdown">
                <div>
                  <span>Strength entries</span>
                  <strong>{report.totals.exerciseEntries}</strong>
                </div>

                <div>
                  <span>Strength repetitions</span>
                  <strong>{report.totals.exerciseRepetitions}</strong>
                </div>

                <div>
                  <span>Cardio sessions</span>
                  <strong>{report.totals.cardioSessions}</strong>
                </div>

                <div>
                  <span>Cardio minutes</span>
                  <strong>{report.totals.cardioMinutes}</strong>
                </div>

                <div>
                  <span>Grip repetitions</span>
                  <strong>{report.totals.gripRepetitions}</strong>
                </div>
              </div>
            </section>

            <section className="panel">
              <div className="section-heading">
                <div>
                  <h2>Body metrics</h2>
                  <p>Your recorded weight progress</p>
                </div>
                <Scale size={20} />
              </div>

              {latestMetric ? (
                <div className="report-weight">
                  <strong>
                    {latestMetric.weightKg}
                    <small> kg</small>
                  </strong>

                  <span>BMI: {latestMetric.bmi}</span>

                  {weightChange !== null && (
                    <span>
                      Overall recorded change:{" "}
                      {weightChange > 0 ? "+" : ""}
                      {weightChange} kg
                    </span>
                  )}

                  <small>
                    Latest measurement:{" "}
                    {formatDate(latestMetric.measuredAt)}
                  </small>
                </div>
              ) : (
                <div className="history-empty">
                  No body measurements recorded.
                </div>
              )}
            </section>
          </div>

          <section className="panel report-note">
            <h2>Consistency over intensity</h2>
            <p>
              Every recorded workout, cardio session and grip exercise
              contributes to your long-term progress. Focus on maintaining
              a sustainable routine and reviewing your trends over time.
            </p>
          </section>
        </>
      )}
    </DashboardLayout>
  );
}
