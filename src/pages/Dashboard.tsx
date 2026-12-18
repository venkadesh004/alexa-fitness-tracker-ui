
import { useEffect, useState } from "react";
import {
  Activity,
  Dumbbell,
  Footprints,
  Hand,
  Scale,
} from "lucide-react";

import { api } from "../services/api";
import type { FitnessReport } from "../types/fitness";

import DashboardLayout from "../components/layout/DashboardLayout";
import StatCard from "../components/dashboard/StatCard";
import WeeklyOverview from "../components/dashboard/WeeklyOverview";
import BodyMetrics from "../components/dashboard/BodyMetrics";

export default function Dashboard() {
  const [daily, setDaily] = useState<FitnessReport | null>(null);
  const [weekly, setWeekly] = useState<FitnessReport | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadData() {
      try {
        const [dailyResponse, weeklyResponse] = await Promise.all([
          api.get<FitnessReport>("/reports/daily"),
          api.get<FitnessReport>("/reports/weekly"),
        ]);

        setDaily(dailyResponse.data);
        setWeekly(weeklyResponse.data);
      } catch {
        console.error("Athena API error:", error);
        setError("Unable to load dashboard data. Check the browser console.");

      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  const totals = daily?.totals;

  const cards = [
    {
      label: "Weight",
      value: daily?.latestBodyMetric
        ? `${daily.latestBodyMetric.weightKg} kg`
        : "--",
      detail: "Latest measurement",
      icon: Scale,
    },
    {
      label: "Cardio",
      value: `${totals?.cardioMinutes ?? 0} min`,
      detail: "Today's cardio",
      icon: Footprints,
    },
    {
      label: "Strength",
      value: totals?.exerciseRepetitions ?? 0,
      detail: "Today's repetitions",
      icon: Dumbbell,
    },
    {
      label: "Grip",
      value: totals?.gripRepetitions ?? 0,
      detail: "Today's repetitions",
      icon: Hand,
    },
  ];

  return (
    <DashboardLayout>
      <section className="welcome">
        <div>
          <div className="eyebrow">YOUR FITNESS JOURNEY</div>
          <h2>Consistency over intensity.</h2>
          <p>
            Small improvements, repeated every day, build lasting results.
          </p>
        </div>
        <Activity size={54} strokeWidth={1.2} />
      </section>

      {error && <div className="error">{error}</div>}

      {loading ? (
        <div className="loading">Loading your fitness data...</div>
      ) : (
        <>
          <section className="section">
            <div className="section-heading">
              <div>
                <h2>Today's overview</h2>
                <p>Your activity at a glance</p>
              </div>
            </div>

            <div className="stats-grid">
              {cards.map((card) => (
                <StatCard key={card.label} {...card} />
              ))}
            </div>
          </section>

          <section className="content-grid">
            <WeeklyOverview report={weekly} />
            <BodyMetrics metric={daily?.latestBodyMetric ?? null} />
          </section>
        </>
      )}
    </DashboardLayout>
  );
}
