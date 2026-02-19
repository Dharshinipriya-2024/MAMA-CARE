import { useState } from "react";
import Layout from "@/components/Layout";
import { Play, CheckCircle, AlertTriangle, TrendingUp } from "lucide-react";

interface Exercise {
  id: number;
  title: string;
  duration: string;
  trimester: string;
  category: string;
  icon: string;
  description: string;
  restricted: boolean;
  completed: boolean;
}

const exercises: Exercise[] = [
  { id: 1, title: "Morning Walk", duration: "20 min", trimester: "All", category: "Cardio", icon: "🚶‍♀️", description: "Gentle 20-minute walk at comfortable pace. Improves circulation and mood.", restricted: false, completed: true },
  { id: 2, title: "Prenatal Yoga", duration: "15 min", trimester: "2nd & 3rd", category: "Yoga", icon: "🧘‍♀️", description: "Gentle stretches for hip and back relief. Reduces swelling and stress.", restricted: false, completed: false },
  { id: 3, title: "Deep Breathing", duration: "10 min", trimester: "All", category: "Breathing", icon: "🌬️", description: "4-7-8 breathing technique. Calms mind and prepares for labor.", restricted: false, completed: true },
  { id: 4, title: "Pelvic Floor Exercise", duration: "10 min", trimester: "All", category: "Strength", icon: "💪", description: "Kegel exercises to strengthen pelvic muscles for delivery preparation.", restricted: false, completed: false },
  { id: 5, title: "Cat-Cow Stretch", duration: "8 min", trimester: "1st & 2nd", category: "Yoga", icon: "🐱", description: "Gentle spinal movement to relieve back pain and improve posture.", restricted: false, completed: false },
  { id: 6, title: "High Impact Aerobics", duration: "30 min", trimester: "All", category: "Cardio", icon: "⚠️", description: "Not recommended during pregnancy due to fall risk and joint stress.", restricted: true, completed: false },
];

const categories = ["All", "Cardio", "Yoga", "Breathing", "Strength"];

export default function Exercise() {
  const [filter, setFilter] = useState("All");
  const [exList, setExList] = useState(exercises);

  const toggleComplete = (id: number) => {
    setExList(exList.map(e => e.id === id && !e.restricted ? { ...e, completed: !e.completed } : e));
  };

  const filtered = filter === "All" ? exList : exList.filter(e => e.category === filter);
  const completedCount = exList.filter(e => e.completed).length;
  const totalSafe = exList.filter(e => !e.restricted).length;

  return (
    <Layout>
      <div className="px-4 pt-4 space-y-5">
        {/* Banner */}
        <div className="rounded-3xl p-5" style={{ background: "var(--gradient-amber)" }}>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-white/80 text-sm font-semibold">Week 22 • 2nd Trimester</p>
              <h2 className="font-heading font-black text-white text-xl mt-1">Daily Exercises 🧘</h2>
              <p className="text-white/80 text-sm mt-1">Safe prenatal workout plan</p>
            </div>
            <div className="text-center bg-white/20 rounded-2xl px-4 py-3">
              <p className="text-white font-black text-2xl">{completedCount}/{totalSafe}</p>
              <p className="text-white/80 text-xs">Done Today</p>
            </div>
          </div>
          {/* Progress */}
          <div className="mt-4">
            <div className="bg-white/30 rounded-full h-2.5">
              <div
                className="h-2.5 rounded-full bg-white transition-all"
                style={{ width: `${(completedCount / totalSafe) * 100}%` }}
              />
            </div>
            <p className="text-white/80 text-xs mt-1.5 text-right font-semibold">
              {Math.round((completedCount / totalSafe) * 100)}% complete
            </p>
          </div>
        </div>

        {/* High BP Warning */}
        <div className="flex items-start gap-3 bg-primary-soft border border-primary/20 rounded-2xl p-3">
          <AlertTriangle size={18} className="text-primary shrink-0 mt-0.5" />
          <div>
            <p className="text-foreground text-xs font-black">Your Profile: Normal Pregnancy ✓</p>
            <p className="text-muted-foreground text-xs mt-0.5">All safe exercises are enabled. High-risk exercises are marked and restricted.</p>
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`shrink-0 px-4 py-2 rounded-2xl text-sm font-bold transition-all ${
                filter === cat
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Weekly Streak */}
        <div className="card-health">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp size={18} className="text-secondary" />
            <h3 className="font-heading font-bold text-foreground text-sm">Weekly Streak 🔥</h3>
          </div>
          <div className="flex justify-between gap-1">
            {["M","T","W","T","F","S","S"].map((d, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div className={`w-full h-8 rounded-xl flex items-center justify-center text-xs font-bold ${
                  i < 4 ? "bg-secondary text-secondary-foreground" : "bg-muted text-muted-foreground"
                }`}>
                  {i < 4 ? "✓" : "–"}
                </div>
                <span className="text-xs text-muted-foreground font-semibold">{d}</span>
              </div>
            ))}
          </div>
          <p className="text-secondary font-bold text-sm text-center mt-2">4-day streak! Keep it up! 🌟</p>
        </div>

        {/* Exercise List */}
        <div>
          <h3 className="section-title mb-3">Today's Exercises</h3>
          <div className="flex flex-col gap-3">
            {filtered.map(ex => (
              <div
                key={ex.id}
                className={`card-health ${ex.restricted ? "opacity-60 border-2 border-dashed border-destructive/40" : ""}`}
              >
                <div className="flex items-start gap-3">
                  <span className="text-3xl shrink-0">{ex.icon}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-heading font-bold text-foreground text-sm">{ex.title}</p>
                        <div className="flex gap-2 mt-1">
                          <span className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full font-medium">
                            ⏱ {ex.duration}
                          </span>
                          <span className="text-xs bg-accent-soft text-accent px-2 py-0.5 rounded-full font-medium">
                            {ex.trimester}
                          </span>
                        </div>
                        <p className="text-muted-foreground text-xs mt-1.5 leading-snug">{ex.description}</p>
                      </div>
                      {!ex.restricted && (
                        <button
                          onClick={() => toggleComplete(ex.id)}
                          className="shrink-0 mt-0.5"
                        >
                          {ex.completed
                            ? <CheckCircle size={28} className="text-secondary" fill="hsl(152 40% 55%)" />
                            : <div className="w-7 h-7 rounded-full border-2 border-border" />
                          }
                        </button>
                      )}
                    </div>
                    {ex.restricted ? (
                      <span className="inline-flex items-center gap-1 text-xs bg-destructive/10 text-destructive font-bold px-2 py-1 rounded-lg mt-2">
                        <AlertTriangle size={11} /> Not Safe During Pregnancy
                      </span>
                    ) : (
                      <button className="flex items-center gap-1.5 text-xs text-primary font-bold mt-2">
                        <Play size={12} fill="hsl(347 77% 60%)" />
                        Start Exercise
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
