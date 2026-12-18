
import { useCallback, useEffect, useState } from "react";
import {
  Dumbbell,
  CheckCircle,
  Loader2,
  RefreshCw,
  Clock,
  Layers,
  Repeat,
} from "lucide-react";

import { api } from "../services/api";
import DashboardLayout from "../components/layout/DashboardLayout";

interface Workout {
  _id: string;
  exercise: string;
  pillar: string;
  sets: number;
  repetitions: number;
  performedAt: string;
}

export default function Workouts() {
  const [exercise, setExercise] = useState("push-ups");
  const [pillar, setPillar] = useState("strength");
  const [sets, setSets] = useState(2);
  const [repetitions, setRepetitions] = useState(8);

  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [loading, setLoading] = useState(false);
  const [historyLoading, setHistoryLoading] = useState(true);
  const [error, setError] = useState("");
  const [historyError, setHistoryError] = useState("");
  const [success, setSuccess] = useState("");

  const loadWorkouts = useCallback(async () => {
    setHistoryLoading(true);
    setHistoryError("");

    try {
      const response = await api.get<Workout[]>("/workouts/today");
      setWorkouts(response.data);
    } catch (err) {
      console.error("Unable to load workout history:", err);
      setHistoryError("Unable to load today's workout history.");
    } finally {
      setHistoryLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadWorkouts();
  }, [loadWorkouts]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      await api.post("/workouts", {
        exercise: exercise.trim(),
        pillar,
        sets,
        repetitions,
      });

      setSuccess("Workout saved successfully!");

      // Refresh history immediately after saving.
      await loadWorkouts();
    } catch (err) {
      console.error("Workout logging failed:", err);
      setError("Unable to save workout. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const totalRepetitions = workouts.reduce(
    (total, workout) => total + workout.sets * workout.repetitions,
    0
  );

  const totalSets = workouts.reduce(
    (total, workout) => total + workout.sets,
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
          <div className="eyebrow">FITNESS TRACKING / STRENGTH</div>
          <h2>Workout tracker</h2>
          <p>Record and review your strength training sessions.</p>
        </div>
        <Dumbbell size={36} />
      </section>

      <div className="workout-grid">
        <section className="panel workout-form-panel">
          <div className="section-heading">
            <div>
              <h2>Log a workout</h2>
              <p>Enter your exercise details</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="workout-form">
            <label>
              Exercise name
              <input
                type="text"
                value={exercise}
                onChange={(e) => setExercise(e.target.value)}
                placeholder="e.g. push-ups"
                required
              />
            </label>

            <label>
              Fitness pillar
              <select
                value={pillar}
                onChange={(e) => setPillar(e.target.value)}
              >
                <option value="strength">Strength</option>
                <option value="core">Core</option>
                <option value="posture">Posture</option>
                <option value="mobility">Mobility</option>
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
              disabled={loading || !exercise.trim()}
            >
              {loading ? (
                <>
                  <Loader2 className="spin" size={18} />
                  Saving...
                </>
              ) : (
                "Save workout"
              )}
            </button>
          </form>

          {error && <div className="error">{error}</div>}

          {success && (
            <div className="success-message">
              <CheckCircle size={20} />
              <div>
                <strong>{success}</strong>
                <p>Your workout has been added to today's history.</p>
              </div>
            </div>
          )}
        </section>

        <section className="panel workout-preview">
          <div className="section-heading">
            <div>
              <h2>Today's summary</h2>
              <p>Your training volume</p>
            </div>
            <Dumbbell size={20} />
          </div>

          <div className="preview-total">
            <span>Total repetitions</span>
            <strong>{totalRepetitions}</strong>
            <small>Across all exercises</small>
          </div>

          <div className="summary-details">
            <div>
              <Layers size={17} />
              <span>Total sets</span>
              <strong>{totalSets}</strong>
            </div>

            <div>
              <Repeat size={17} />
              <span>Workout entries</span>
              <strong>{workouts.length}</strong>
            </div>
          </div>
        </section>
      </div>

      <section className="panel history-panel">
        <div className="section-heading">
          <div>
            <h2>Today's workout history</h2>
            <p>Your recorded exercises</p>
          </div>

          <button
            className="icon-button"
            onClick={() => void loadWorkouts()}
            disabled={historyLoading}
            aria-label="Refresh workout history"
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
            <Loader2 className="spin" size={22} />
            <span>Loading workout history...</span>
          </div>
        ) : workouts.length === 0 ? (
          <div className="history-empty">
            <Dumbbell size={28} />
            <strong>No workouts recorded today</strong>
            <span>Your completed exercises will appear here.</span>
          </div>
        ) : (
          <div className="history-list">
            {workouts.map((workout) => (
              <article className="history-item" key={workout._id}>
                <div className="history-icon">
                  <Dumbbell size={20} />
                </div>

                <div className="history-info">
                  <strong>{workout.exercise}</strong>
                  <span>
                    {workout.pillar} · {workout.sets} sets ×{" "}
                    {workout.repetitions} reps
                  </span>
                </div>

                <div className="history-volume">
                  <strong>
                    {workout.sets * workout.repetitions}
                  </strong>
                  <span>reps</span>
                </div>

                <div className="history-time">
                  <Clock size={14} />
                  {formatTime(workout.performedAt)}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </DashboardLayout>
  );
}
