import { useCallback, useEffect, useState } from "react";
import {
  Hand,
  CheckCircle,
  Loader2,
  RefreshCw,
  Clock,
  Layers,
  Repeat,
} from "lucide-react";

import { api } from "../services/api";
import DashboardLayout from "../components/layout/DashboardLayout";

type HandType = "left" | "right" | "both";

interface GripSession {
  _id: string;
  exercise: string;
  hand: HandType;
  sets: number;
  repetitions: number;
  performedAt: string;
}

export default function Grip() {
  const [exercise, setExercise] = useState("hand-gripper");
  const [hand, setHand] = useState<HandType>("both");
  const [sets, setSets] = useState(2);
  const [repetitions, setRepetitions] = useState(15);

  const [sessions, setSessions] = useState<GripSession[]>([]);
  const [loading, setLoading] = useState(false);
  const [historyLoading, setHistoryLoading] = useState(true);
  const [error, setError] = useState("");
  const [historyError, setHistoryError] = useState("");
  const [success, setSuccess] = useState("");

  const loadSessions = useCallback(async () => {
    setHistoryLoading(true);
    setHistoryError("");

    try {
      const response = await api.get<GripSession[]>("/grip");

      const records = [...response.data].sort(
        (a, b) =>
          new Date(b.performedAt).getTime() - new Date(a.performedAt).getTime(),
      );

      setSessions(records);
    } catch (err) {
      console.error("Unable to load grip history:", err);
      setHistoryError("Unable to load grip history.");
    } finally {
      setHistoryLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadSessions();
  }, [loadSessions]);

  const today = new Date().toLocaleDateString("en-CA", {
    timeZone: "Asia/Kolkata",
  });

  const todaySessions = sessions.filter(
    (session) =>
      new Date(session.performedAt).toLocaleDateString("en-CA", {
        timeZone: "Asia/Kolkata",
      }) === today,
  );

  const totalRepetitions = todaySessions.reduce(
    (total, session) => total + session.sets * session.repetitions,
    0,
  );

  const totalSets = todaySessions.reduce(
    (total, session) => total + session.sets,
    0,
  );

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      await api.post("/grip", {
        exercise: exercise.trim(),
        hand,
        sets,
        repetitions,
      });

      setSuccess("Grip session saved successfully!");

      await loadSessions();
    } catch (err) {
      console.error("Grip logging failed:", err);
      setError("Unable to save grip session. Please try again.");
    } finally {
      setLoading(false);
    }
  }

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
          <div className="eyebrow">FITNESS TRACKING / GRIP STRENGTH</div>
          <h2>Grip tracker</h2>
          <p>Build and monitor your grip strength.</p>
        </div>

        <Hand size={36} />
      </section>

      <div className="workout-grid">
        <section className="panel workout-form-panel">
          <div className="section-heading">
            <div>
              <h2>Log grip exercise</h2>
              <p>Record your grip training</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="workout-form">
            <label>
              Exercise name
              <input
                type="text"
                value={exercise}
                onChange={(e) => setExercise(e.target.value)}
                placeholder="e.g. hand-gripper"
                required
              />
            </label>

            <label>
              Hand
              <select
                value={hand}
                onChange={(e) => setHand(e.target.value as HandType)}
              >
                <option value="left">Left hand</option>
                <option value="right">Right hand</option>
                <option value="both">Both hands</option>
              </select>
            </label>

            <div className="form-row">
              <label>
                Sets
                <input
                  type="number"
                  min="1"
                  max="100"
                  value={sets}
                  onChange={(e) => setSets(Number(e.target.value))}
                  required
                />
              </label>

              <label>
                Repetitions per set
                <input
                  type="number"
                  min="1"
                  max="1000"
                  value={repetitions}
                  onChange={(e) => setRepetitions(Number(e.target.value))}
                  required
                />
              </label>
            </div>

            <div className="workout-total">
              <span>Total repetitions</span>
              <strong>{sets * repetitions}</strong>
            </div>

            <button
              type="submit"
              className="primary-button"
              disabled={
                loading || !exercise.trim() || sets < 1 || repetitions < 1
              }
            >
              {loading ? (
                <>
                  <Loader2 size={18} className="spin" />
                  Saving...
                </>
              ) : (
                "Save grip session"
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
              <p>Your grip training volume</p>
            </div>
            <Hand size={20} />
          </div>

          <div className="preview-total">
            <span>Total repetitions</span>
            <strong>{totalRepetitions}</strong>
            <small>Today's grip volume</small>
          </div>

          <div className="summary-details">
            <div>
              <Layers size={17} />
              <span>Total sets</span>
              <strong>{totalSets}</strong>
            </div>

            <div>
              <Repeat size={17} />
              <span>Sessions</span>
              <strong>{sessions.length}</strong>
            </div>
          </div>
        </section>
      </div>

      <section className="panel history-panel">
        <div className="section-heading">
          <div>
            <h2>Grip history</h2>
            <p>Your recorded grip exercises</p>
          </div>

          <button
            className="icon-button"
            onClick={() => void loadSessions()}
            disabled={historyLoading}
            aria-label="Refresh grip history"
          >
            <RefreshCw size={17} className={historyLoading ? "spin" : ""} />
          </button>
        </div>

        {historyError && <div className="error">{historyError}</div>}

        {historyLoading ? (
          <div className="history-empty">
            <Loader2 size={22} className="spin" />
            <span>Loading grip history...</span>
          </div>
        ) : sessions.length === 0 ? (
          <div className="history-empty">
            <Hand size={28} />
            <strong>No grip exercises recorded yet</strong>
            <span>Your completed sessions will appear here.</span>
          </div>
        ) : (
          <div className="history-list">
            {sessions.map((session) => (
              <article className="history-item" key={session._id}>
                <div className="history-icon">
                  <Hand size={20} />
                </div>

                <div className="history-info">
                  <strong>{session.exercise}</strong>
                  <span>
                    {session.hand} hand · {session.sets} sets ×{" "}
                    {session.repetitions} reps
                  </span>
                </div>

                <div className="history-volume">
                  <strong>{session.sets * session.repetitions}</strong>
                  <span>reps</span>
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
