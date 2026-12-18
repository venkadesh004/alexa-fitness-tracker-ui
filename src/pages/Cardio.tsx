
import { useCallback, useEffect, useState } from "react";
import {
  Activity,
  CheckCircle,
  Clock,
  Footprints,
  Loader2,
  RefreshCw,
} from "lucide-react";

import { api } from "../services/api";
import DashboardLayout from "../components/layout/DashboardLayout";

interface CardioSession {
  _id: string;
  activity: string;
  durationMinutes: number;
  intensity: "easy" | "moderate" | "hard";
  performedAt: string;
}

const activities = [
  "walking",
  "running",
  "cycling",
  "swimming",
  "hiking",
  "other",
];

export default function Cardio() {
  const [activity, setActivity] = useState("walking");
  const [durationMinutes, setDurationMinutes] = useState(20);
  const [intensity, setIntensity] = useState<
    "easy" | "moderate" | "hard"
  >("easy");

  const [sessions, setSessions] = useState<CardioSession[]>([]);
  const [loading, setLoading] = useState(false);
  const [historyLoading, setHistoryLoading] = useState(true);
  const [error, setError] = useState("");
  const [historyError, setHistoryError] = useState("");
  const [success, setSuccess] = useState("");

  const loadSessions = useCallback(async () => {
    setHistoryLoading(true);
    setHistoryError("");

    try {
      const response = await api.get<CardioSession[]>("/cardio/today");
      setSessions(response.data);
    } catch (err) {
      console.error("Unable to load cardio history:", err);
      setHistoryError("Unable to load today's cardio history.");
    } finally {
      setHistoryLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadSessions();
  }, [loadSessions]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      await api.post("/cardio", {
        activity,
        durationMinutes,
        intensity,
      });

      setSuccess("Cardio session saved successfully!");

      await loadSessions();
    } catch (err) {
      console.error("Cardio logging failed:", err);
      setError("Unable to save cardio session. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const totalMinutes = sessions.reduce(
    (total, session) => total + session.durationMinutes,
    0
  );

  function formatTime(date: string) {
    return new Date(date).toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  return (
    <DashboardLayout>
      <section className="page-intro">
        <div>
          <div className="eyebrow">FITNESS TRACKING / CARDIO</div>
          <h2>Cardio tracker</h2>
          <p>Build your endurance, one session at a time.</p>
        </div>
        <Footprints size={36} />
      </section>

      <div className="workout-grid">
        <section className="panel workout-form-panel">
          <div className="section-heading">
            <div>
              <h2>Log cardio session</h2>
              <p>Record your activity</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="workout-form">
            <label>
              Activity
              <select
                value={activity}
                onChange={(e) => setActivity(e.target.value)}
              >
                {activities.map((item) => (
                  <option key={item} value={item}>
                    {item.charAt(0).toUpperCase() + item.slice(1)}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Duration (minutes)
              <input
                type="number"
                min="1"
                max="1440"
                value={durationMinutes}
                onChange={(e) =>
                  setDurationMinutes(Number(e.target.value))
                }
                required
              />
            </label>

            <label>
              Intensity
              <select
                value={intensity}
                onChange={(e) =>
                  setIntensity(
                    e.target.value as "easy" | "moderate" | "hard"
                  )
                }
              >
                <option value="easy">Easy</option>
                <option value="moderate">Moderate</option>
                <option value="hard">Hard</option>
              </select>
            </label>

            <button
              type="submit"
              className="primary-button"
              disabled={loading || durationMinutes < 1}
            >
              {loading ? (
                <>
                  <Loader2 size={18} className="spin" />
                  Saving...
                </>
              ) : (
                "Save cardio session"
              )}
            </button>
          </form>

          {error && <div className="error">{error}</div>}

          {success && (
            <div className="success-message">
              <CheckCircle size={20} />
              <div>
                <strong>{success}</strong>
                <p>Your session has been added to today's history.</p>
              </div>
            </div>
          )}
        </section>

        <section className="panel workout-preview">
          <div className="section-heading">
            <div>
              <h2>Today's summary</h2>
              <p>Your cardio activity</p>
            </div>
            <Activity size={20} />
          </div>

          <div className="preview-total">
            <span>Total cardio duration</span>
            <strong>{totalMinutes}</strong>
            <small>Minutes</small>
          </div>

          <div className="summary-details">
            <div>
              <Footprints size={17} />
              <span>Sessions</span>
              <strong>{sessions.length}</strong>
            </div>

            <div>
              <Clock size={17} />
              <span>Average duration</span>
              <strong>
                {sessions.length
                  ? Math.round(totalMinutes / sessions.length)
                  : 0}{" "}
                min
              </strong>
            </div>
          </div>
        </section>
      </div>

      <section className="panel history-panel">
        <div className="section-heading">
          <div>
            <h2>Today's cardio history</h2>
            <p>Your recorded sessions</p>
          </div>

          <button
            className="icon-button"
            onClick={() => void loadSessions()}
            disabled={historyLoading}
            aria-label="Refresh cardio history"
          >
            <RefreshCw
              size={17}
              className={historyLoading ? "spin" : ""}
            />
          </button>
        </div>

        {historyError && <div className="error">{historyError}</div>}

        {historyLoading ? (
          <div className="history-empty">
            <Loader2 size={22} className="spin" />
            <span>Loading cardio history...</span>
          </div>
        ) : sessions.length === 0 ? (
          <div className="history-empty">
            <Footprints size={28} />
            <strong>No cardio sessions recorded today</strong>
            <span>Your completed sessions will appear here.</span>
          </div>
        ) : (
          <div className="history-list">
            {sessions.map((session) => (
              <article className="history-item" key={session._id}>
                <div className="history-icon">
                  <Footprints size={20} />
                </div>

                <div className="history-info">
                  <strong>{session.activity}</strong>
                  <span>
                    {session.intensity} intensity
                  </span>
                </div>

                <div className="history-volume">
                  <strong>{session.durationMinutes}</strong>
                  <span>minutes</span>
                </div>

                <div className="history-time">
                  <Clock size={14} />
                  {formatTime(session.performedAt)}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </DashboardLayout>
  );
}
